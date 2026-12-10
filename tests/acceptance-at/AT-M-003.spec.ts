// Acceptance-defect tests AT-M-003 (acceptance/AT/AT-M-003.feature): Dunkles Design ohne helle Pills in der
// Fallansicht (UIR-THEME-008). Synthetic data only.
// Colours are read from the rendered page (getComputedStyle; Tailwind v4 emits oklch, so every colour is normalised
// through a 2D canvas to sRGB) and judged by WCAG relative luminance L: "dark background" = the composited background
// behind the element (all ancestor layers, alpha-blended) has L ≤ 0.15; "light text" = L ≥ 0.3; "light" surface or
// cursor = L > 0.3 (white 1.0, gray-50 ≈ 0.95, Recharts default cursor #ccc ≈ 0.6).
import type { Locator, Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';
import { waitForStableRects } from './helpers';

const DARK_BG_MAX = 0.15;
const LIGHT_TEXT_MIN = 0.3;
const LIGHT_MIN = 0.3;

/** Background: logged in → Design → Dunkel → /case/pat-uka-004, once the header and the charts are rendered. */
async function background(page: Page, loginAs: (user: string) => Promise<void>) {
  await loginAs('klinikleitung');
  await page.getByRole('button', { name: 'Design' }).click();
  await page.getByRole('menuitemradio', { name: 'Dunkel' }).click();
  await expect(page.locator('html')).toHaveClass(/\bdark\b/);
  await page.goto('/case/pat-uka-004');
  await expect(page.locator('main h1').first()).toBeVisible();
  await expect(page.locator('main .recharts-surface').first()).toBeVisible();
  await expect(page.locator('html')).toHaveClass(/\bdark\b/);
}

interface Look { bg: number; text: number; desc: string }

/** Composited background luminance behind `el` and luminance of its text colour (evaluated in the page). */
async function look(loc: Locator): Promise<Look> {
  return loc.evaluate((el) => {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    const rgba = (c: string): [number, number, number, number] => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = '#000';
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      return [d[0], d[1], d[2], d[3] / 255];
    };
    const lum = ([r, g, b]: number[]) => {
      const f = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const chain: Element[] = [];
    for (let e: Element | null = el; e; e = e.parentElement) chain.unshift(e);
    let acc = [255, 255, 255];
    for (const e of chain) {
      const [r, g, b, a] = rgba(getComputedStyle(e).backgroundColor);
      acc = [r * a + acc[0] * (1 - a), g * a + acc[1] * (1 - a), b * a + acc[2] * (1 - a)];
    }
    const text = rgba(getComputedStyle(el).color);
    return { bg: lum(acc), text: lum(text), desc: `<${el.tagName.toLowerCase()} class="${el.getAttribute('class') ?? ''}"> "${(el.textContent ?? '').trim().slice(0, 40)}"` };
  });
}

async function expectDarkWithLightText(loc: Locator, what: string) {
  const l = await look(loc);
  expect(l.bg, `${what}: background luminance (dark ≤ ${DARK_BG_MAX}) — ${l.desc}`).toBeLessThanOrEqual(DARK_BG_MAX);
  expect(l.text, `${what}: text luminance (light ≥ ${LIGHT_TEXT_MIN}) — ${l.desc}`).toBeGreaterThanOrEqual(LIGHT_TEXT_MIN);
}

test('[AT-M-003] Pills und Badges der Fallansicht sind dunkel', async ({ page, loginAs }) => {
  await background(page, loginAs);

  const pill = page.locator('main span', { hasText: /seit\s+2\.8\.2023/ }).filter({ hasText: 'AMD' }).filter({ hasText: '(OS)' }).first();
  await expect(pill, 'pill "AMD (OS) seit 2.8.2023"').toBeVisible();
  await expectDarkWithLightText(pill, 'pill "AMD (OS) seit 2.8.2023"');
  for (const inner of await pill.locator('span').all()) await expectDarkWithLightText(inner, 'pill "AMD (OS) seit 2.8.2023" (part)');

  const eyeBadges = page.locator('main span').getByText('OS', { exact: true });
  expect(await eyeBadges.count(), 'eye badges "OS"').toBeGreaterThan(0);
  for (const b of await eyeBadges.all()) await expectDarkWithLightText(b, 'eye badge "OS"');

  const drugPills = page.locator('main span').getByText('Aflibercept', { exact: true });
  expect(await drugPills.count(), 'medication pills "Aflibercept"').toBeGreaterThan(0);
  for (const p of await drugPills.all()) await expectDarkWithLightText(p, 'medication pill "Aflibercept"');

  const circles = page.locator('main div[role="button"] > span.rounded-full').filter({ hasText: /^\d+$/ });
  expect(await circles.count(), 'injection number circles').toBeGreaterThan(0);
  for (const c of await circles.all()) await expectDarkWithLightText(c, 'injection number circle');
});

test('[AT-M-003] Keine hellen Flächen in der Fallansicht', async ({ page, loginAs }) => {
  await background(page, loginAs);

  // Header (the patient header card holding the h1) and the timeline strip with its visit nodes.
  const header = page.locator('main h1').first().locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]');
  await expectDarkWithLightText(header, 'patient header');
  const timeline = page.locator('main').getByText(/^Behandlungsverlauf$/i).first();
  await expect(timeline, 'timeline heading').toBeVisible();
  expect((await look(timeline)).bg, 'timeline background').toBeLessThanOrEqual(DARK_BG_MAX);
  const nodes = timeline.locator('xpath=..').locator('div.rounded-lg.border');
  expect(await nodes.count(), 'timeline visit nodes').toBeGreaterThan(0);
  for (const node of await nodes.all()) {
    expect((await look(node)).bg, 'timeline visit node background').toBeLessThanOrEqual(DARK_BG_MAX);
  }

  // Chart grids: the card behind every chart is dark and the grid lines are not light.
  const charts = page.locator('main .recharts-wrapper');
  const n = await charts.count();
  expect(n, 'charts in the case view').toBeGreaterThan(0);
  for (let i = 0; i < n; i++) {
    const s = charts.nth(i).locator('svg.recharts-surface').first();
    expect((await look(s)).bg, `chart ${i}: background`).toBeLessThanOrEqual(DARK_BG_MAX);
  }
  const gridLums = await page.locator('main .recharts-cartesian-grid line').evaluateAll((els) => {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    return els.map((e) => {
      const c = getComputedStyle(e).stroke;
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = '#000';
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      const f = (v: number) => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
      return { c, lum: 0.2126 * f(d[0]) + 0.7152 * f(d[1]) + 0.0722 * f(d[2]) };
    });
  });
  expect(gridLums.length, 'chart grid lines').toBeGreaterThan(0);
  for (const g of gridLums) expect(g.lum, `grid line ${g.c} is not light`).toBeLessThanOrEqual(LIGHT_MIN);

  // Tooltip boxes and the hover cursor: every chart must show its own tooltip box and hover cursor. Hover points are
  // the centres of its data marks (scatter symbols, bars, built-in and custom line dots — scatter tooltips/cursors only
  // appear on a point; the Visus/CRT tooltip stays empty on injection/OCT-only rows), then a sweep across the plot area.
  for (let i = 0; i < n; i++) {
    const wrapper = charts.nth(i);
    await wrapper.scrollIntoViewIfNeeded();
    await expect(wrapper.locator('svg.recharts-surface').first(), `chart ${i}: chart surface`).toBeVisible();
    await waitForStableRects(wrapper.locator('svg.recharts-surface').first());
    await waitForStableRects(wrapper.locator('.recharts-scatter-symbol, .recharts-bar-rectangle, .recharts-dot, .recharts-line-dot, .recharts-line-dots circle')); // Recharts mark animation finished
    const box = await wrapper.locator('svg.recharts-surface').first().boundingBox();
    expect(box, `chart ${i}: bounding box`).not.toBeNull();
    const marks = await wrapper
      .locator('.recharts-scatter-symbol, .recharts-bar-rectangle, .recharts-dot, .recharts-line-dot, .recharts-line-dots circle')
      .evaluateAll((els) => els
        .map((e) => e.getBoundingClientRect())
        .filter((r) => r.width > 0 && r.height > 0)
        .slice(0, 12)
        .map((r) => ({ x: r.x + r.width / 2, y: r.y + r.height / 2 })));
    const points = [
      ...marks,
      ...Array.from({ length: 17 }, (_, k) => 0.1 + k * 0.05).map((fx) => ({ x: box!.x + box!.width * fx, y: box!.y + box!.height * 0.5 })),
    ];
    let tooltipSeen = false;
    let cursorSeen = false;
    for (const pt of points) {
      if (tooltipSeen && cursorSeen) break;
      await page.mouse.move(pt.x, pt.y);
      const tip = wrapper.locator('.recharts-tooltip-wrapper > *');
      const tipShown = async () => (await tip.count()) > 0 && (await tip.first().isVisible());
      // Wait (bounded) for what is still missing: the tooltip box or the hover cursor; no fixed wait.
      await expect
        .poll(async () => (!tooltipSeen && (await tipShown()))
          || (!cursorSeen && (await wrapper.locator('.recharts-tooltip-cursor').count()) > 0), { timeout: 1_000 })
        .toBe(true)
        .catch(() => undefined);
      if (await tipShown()) {
        tooltipSeen = true;
        await expectDarkWithLightText(tip.first(), `chart ${i}: tooltip box`);
      }
      const cursorLums = await wrapper.locator('.recharts-tooltip-cursor').evaluateAll((els) => {
        const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
        const lum = (c: string) => {
          ctx.clearRect(0, 0, 1, 1);
          ctx.fillStyle = '#000';
          ctx.fillStyle = c;
          ctx.fillRect(0, 0, 1, 1);
          const d = ctx.getImageData(0, 0, 1, 1).data;
          const f = (v: number) => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
          return 0.2126 * f(d[0]) + 0.7152 * f(d[1]) + 0.0722 * f(d[2]);
        };
        return els.map((e) => {
          const cs = getComputedStyle(e);
          const paint = [cs.stroke, cs.fill].filter((p) => p && p !== 'none' && !/rgba\(0, 0, 0, 0\)/.test(p));
          return { paints: paint.join(' / '), lum: Math.max(0, ...paint.map(lum)) };
        });
      });
      for (const c of cursorLums) {
        cursorSeen = true;
        expect(c.lum, `chart ${i}: hover cursor ${c.paints} is not light`).toBeLessThanOrEqual(LIGHT_MIN);
      }
    }
    expect(tooltipSeen, `chart ${i}: a tooltip box appeared while hovering`).toBe(true);
    expect(cursorSeen, `chart ${i}: a hover cursor appeared while hovering`).toBe(true);
  }
  await page.mouse.move(0, 0);

  // Cards: every card of the case view is dark.
  const cards = page.locator('main div.rounded-xl');
  expect(await cards.count(), 'cards').toBeGreaterThan(0);
  for (const c of await cards.all()) {
    if (!(await c.isVisible())) continue;
    expect((await look(c)).bg, `card ${await c.evaluate((e) => (e.textContent ?? '').trim().slice(0, 40))}`).toBeLessThanOrEqual(DARK_BG_MAX);
  }

  // No element of the case view keeps a white or light background: every visible element with its own background
  // that carries text (own or in its children) or is a surface (≥ 40×40 px) — small colour swatches/markers without
  // text are excluded; SVG paints (data marks, bands) are not backgrounds and are judged above (grid, cursor).
  const light = await page.locator('main').evaluate((root, max) => {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    const rgba = (c: string): [number, number, number, number] => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = '#000';
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      return [d[0], d[1], d[2], d[3] / 255];
    };
    const lum = ([r, g, b]: number[]) => {
      const f = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const composite = (el: Element) => {
      const chain: Element[] = [];
      for (let e: Element | null = el; e; e = e.parentElement) chain.unshift(e);
      let acc = [255, 255, 255];
      for (const e of chain) {
        const [r, g, b, a] = rgba(getComputedStyle(e).backgroundColor);
        acc = [r * a + acc[0] * (1 - a), g * a + acc[1] * (1 - a), b * a + acc[2] * (1 - a)];
      }
      return lum(acc);
    };
    const out: string[] = [];
    for (const el of Array.from(root.querySelectorAll('*'))) {
      if (el instanceof SVGElement) continue;
      const cs = getComputedStyle(el);
      if (rgba(cs.backgroundColor)[3] === 0) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || cs.visibility === 'hidden' || Number(cs.opacity) === 0) continue;
      const hasText = (el.textContent ?? '').trim() !== '';
      if (!hasText && !(r.width >= 40 && r.height >= 40)) continue;
      const l = composite(el);
      if (l > max) out.push(`<${el.tagName.toLowerCase()} class="${el.getAttribute('class') ?? ''}"> "${(el.textContent ?? '').trim().slice(0, 30)}" L=${l.toFixed(2)}`);
    }
    return out;
  }, LIGHT_MIN);
  expect(light, 'elements of the case view with a white or light background').toEqual([]);
});
