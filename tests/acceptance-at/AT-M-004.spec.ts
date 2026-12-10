// Acceptance-defect tests AT-M-004 (acceptance/AT/AT-M-004.feature): Dunkles Design ohne helle Filter-Chips und
// Status-Pills in der Datenqualität (UIR-THEME-009). Synthetic data only.
// Colours are read from the rendered page (getComputedStyle; Tailwind v4 emits oklch, so every colour is normalised
// through a 2D canvas to sRGB) and judged by WCAG relative luminance L, as in AT-M-003: "dark background" = the
// composited background behind the element (all ancestor layers, alpha-blended) has L ≤ 0.15; "light text" = L ≥ 0.3;
// "light" surface/grid/tick = L > 0.3 for backgrounds, L < 0.3 for tick text is "not light" (white 1.0, gray-50 ≈ 0.95).
// [assessment] The chip count of the .feature ("Alle 17") depends on the selected case; the test checks the active
// "Alle" chip of whichever flagged case it selects, not the number 17.
import type { Locator, Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';
import { waitForStableRects } from './helpers';

test.describe.configure({ timeout: 120_000 });

const DARK_BG_MAX = 0.15;
const LIGHT_TEXT_MIN = 0.3;
const LIGHT_MIN = 0.3;

/** Background: logged in as admin → Design → Dunkel. */
async function darkLogin(page: Page, loginAs: (user: string) => Promise<void>) {
  await loginAs('admin');
  await page.getByRole('button', { name: 'Design' }).click();
  await page.getByRole('menuitemradio', { name: 'Dunkel' }).click();
  await expect(page.locator('html')).toHaveClass(/\bdark\b/);
}

const openPills = (page: Page) => page.locator('main span[aria-label="Status: Offen"]');

/** Opens Datenqualität and selects the first listed case whose review table shows an "Offen" status pill. */
async function selectFlaggedCase(page: Page) {
  await page.goto('/quality');
  await expect(page.getByRole('heading', { name: 'Datenqualität', level: 1 })).toBeVisible();
  const rows = page.locator('main button').filter({ has: page.locator('p.font-mono') });
  await expect(rows.first()).toBeVisible();
  const n = Math.min(await rows.count(), 15);
  for (let i = 0; i < n; i++) {
    await rows.nth(i).click();
    const chips = page.locator('main [role="group"][aria-label="Status"]');
    await expect(chips).toBeVisible();
    if ((await openPills(page).count()) > 0) return;
  }
  throw new Error('no case with an "Offen" status pill among the first listed cases');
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

/**
 * Every visible element under `root` with its own background that carries text (own or in its children) or is a
 * surface (≥ 40×40 px) and whose composited background is light (L > max). SVG paints are not backgrounds.
 */
async function lightSurfaces(root: Locator): Promise<string[]> {
  return root.evaluate((r0, max) => {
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
    for (const el of [r0, ...Array.from(r0.querySelectorAll('*'))]) {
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
}

/** Luminance of the SVG paint (stroke for lines, fill for text) of every element matched by `sel` under `root`. */
async function svgPaintLums(root: Locator, sel: string, prop: 'stroke' | 'fill') {
  return root.locator(sel).evaluateAll((els, p) => {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    return els.map((e) => {
      const c = getComputedStyle(e)[p as 'stroke' | 'fill'];
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = '#000';
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      const f = (v: number) => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
      return { c, lum: 0.2126 * f(d[0]) + 0.7152 * f(d[1]) + 0.0722 * f(d[2]) };
    });
  }, prop);
}

/** Chart checks: dark card behind the surface, grid lines not light, tick labels light, a dark tooltip on hover. */
async function expectDarkChart(page: Page, wrapper: Locator, what: string) {
  await wrapper.scrollIntoViewIfNeeded();
  const surface = wrapper.locator('svg.recharts-surface').first();
  await expect(surface, `${what}: chart surface`).toBeVisible();
  expect((await look(surface)).bg, `${what}: chart background`).toBeLessThanOrEqual(DARK_BG_MAX);

  const grid = await svgPaintLums(wrapper, '.recharts-cartesian-grid line', 'stroke');
  expect(grid.length, `${what}: grid lines`).toBeGreaterThan(0);
  for (const g of grid) expect(g.lum, `${what}: grid line ${g.c} is not light`).toBeLessThanOrEqual(LIGHT_MIN);

  const ticks = await svgPaintLums(wrapper, '.recharts-cartesian-axis-tick-value', 'fill');
  expect(ticks.length, `${what}: tick labels`).toBeGreaterThan(0);
  for (const tk of ticks) expect(tk.lum, `${what}: tick label ${tk.c} is light`).toBeGreaterThanOrEqual(LIGHT_TEXT_MIN);

  await waitForStableRects(surface);
  await waitForStableRects(wrapper.locator('.recharts-bar-rectangle')); // Recharts bar animation finished
  const box = await surface.boundingBox();
  expect(box, `${what}: bounding box`).not.toBeNull();
  const marks = await wrapper.locator('.recharts-bar-rectangle').evaluateAll((els) => els
    .map((e) => e.getBoundingClientRect())
    .filter((r) => r.width > 0 && r.height > 0)
    .slice(0, 8)
    .map((r) => ({ x: r.x + r.width / 2, y: r.y + r.height / 2 })));
  const points = [
    ...marks,
    ...Array.from({ length: 9 }, (_, k) => 0.1 + k * 0.1).map((fy) => ({ x: box!.x + box!.width * 0.5, y: box!.y + box!.height * fy })),
  ];
  let tooltipSeen = false;
  for (const pt of points) {
    await page.mouse.move(pt.x, pt.y);
    const tip = wrapper.locator('.recharts-tooltip-wrapper > *');
    const shown = await expect
      .poll(async () => (await tip.count()) > 0 && (await tip.first().isVisible()), { timeout: 1_000 })
      .toBe(true)
      .then(() => true, () => false);
    if (shown) {
      tooltipSeen = true;
      await expectDarkWithLightText(tip.first(), `${what}: tooltip box`);
      for (const line of await tip.first().locator('div').all()) {
        if (((await line.textContent()) ?? '').trim() === '') continue;
        expect((await look(line)).text, `${what}: tooltip text is light`).toBeGreaterThanOrEqual(LIGHT_TEXT_MIN);
      }
      break;
    }
  }
  expect(tooltipSeen, `${what}: a tooltip box appeared while hovering`).toBe(true);
  await page.mouse.move(0, 0);
}

test('[AT-M-004] Filter-Chip und Status-Pills der Falldetails sind dunkel', async ({ page, loginAs }) => {
  await darkLogin(page, loginAs);
  await selectFlaggedCase(page);

  const chips = page.locator('main [role="group"][aria-label="Status"]');
  const active = chips.locator('button[aria-pressed="true"]');
  await expect(active, 'active filter chip').toHaveCount(1);
  await expect(active, 'active filter chip is "Alle <n>"').toHaveText(/^Alle\s+\d+$/);
  await expectDarkWithLightText(active, 'active filter chip "Alle"');
  for (const c of await chips.locator('button').all()) await expectDarkWithLightText(c, 'filter chip');

  const pills = openPills(page);
  expect(await pills.count(), 'status pills "Offen"').toBeGreaterThan(0);
  for (const p of await pills.all()) await expectDarkWithLightText(p, 'status pill "Offen"');

  // Innermost "space-y-4" container holding the tab bar (stays mounted when the tab changes).
  const detail = page.locator('main div.space-y-4', { has: page.locator('button', { hasText: 'OCT-Aufnahmen' }) }).last();
  await expect(detail.locator('[role="group"][aria-label="Status"]'), 'case detail holds the chips').toHaveCount(1);
  await expect(detail, 'case detail').toBeVisible();
  expect(await lightSurfaces(detail), 'elements of the case detail with a white or light background').toEqual([]);

  // The case detail's second tab, "OCT-Aufnahmen" (UIR-THEME-009), is part of the case detail too.
  await detail.locator('button', { hasText: 'OCT-Aufnahmen' }).first().click();
  await expect(chips, 'values tab left').toHaveCount(0);
  expect(await lightSurfaces(detail), 'OCT tab: elements of the case detail with a white or light background').toEqual([]);
});

test('[AT-M-004] Dokumentationsqualität bleibt dunkel', async ({ page, loginAs }) => {
  await darkLogin(page, loginAs);
  await page.goto('/doc-quality');
  await expect(page.getByRole('heading', { name: 'Dokumentationsqualität', level: 1 })).toBeVisible();
  await expect(page.locator('main .recharts-surface').first()).toBeVisible();

  // Reveal the filter bar ("Zeitraum" toggle); the toggle and the bar are dark with light text.
  const toggle = page.locator('main button', { hasText: /^Zeitraum$/ });
  await toggle.click();
  const bar = page.locator('main div.rounded-xl', { has: page.locator('span', { hasText: /^Zeitraum:$/ }) });
  await expect(bar, 'filter bar').toBeVisible();
  await expectDarkWithLightText(toggle, 'filter toggle "Zeitraum"');
  expect((await look(bar)).bg, 'filter bar background').toBeLessThanOrEqual(DARK_BG_MAX);
  for (const b of await bar.locator('button, select, input, label, span').all()) {
    if (!(await b.isVisible())) continue;
    await expectDarkWithLightText(b, 'filter bar control');
  }

  // Score cards.
  const cards = page.locator('main div.grid > div.rounded-xl');
  expect(await cards.count(), 'score cards').toBeGreaterThanOrEqual(4);
  for (const c of await cards.all()) await expectDarkWithLightText(c, 'score card');

  // Centre comparison chart: grid, ticks, tooltip.
  await expectDarkChart(page, page.locator('main .recharts-wrapper').first(), 'centre comparison chart');
  expect(await lightSurfaces(page.locator('main')), 'overview: elements with a white or light background').toEqual([]);

  // Zentrumsdetails: click the first centre row.
  await page.locator('main table tbody tr').first().click();
  await expect(page.locator('main').getByText('Zentrumsdetails').first()).toBeVisible();
  const detailCards = page.locator('main div.grid > div.rounded-xl');
  expect(await detailCards.count(), 'centre detail score cards').toBeGreaterThanOrEqual(4);
  for (const c of await detailCards.all()) await expectDarkWithLightText(c, 'centre detail score card');
  await expectDarkChart(page, page.locator('main .recharts-wrapper').first(), 'centre detail chart');
  expect(await lightSurfaces(page.locator('main')), 'Zentrumsdetails: elements with a white or light background').toEqual([]);
});
