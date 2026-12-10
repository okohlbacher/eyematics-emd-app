// Acceptance-defect test AT-M-010 (acceptance/AT/AT-M-010.feature): Einstellungs-Drawer der Diagramm-Anzeige im
// dunklen Design (UIR-THEME-007). Synthetic data only.
// Colours are read from the rendered page (getComputedStyle, normalised through a 2D canvas to sRGB) and judged by
// WCAG relative luminance L, as in AT-M-003/AT-M-004: "dark background" = the composited background behind the
// element (all ancestor layers, alpha-blended) has L ≤ 0.15; "light text" = L ≥ 0.3.
// [assessment] "readable" = WCAG 2.x contrast ratio between text and composited background ≥ 4.5:1 (SC 1.4.3, AA).
import type { Locator, Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';

const DARK_BG_MAX = 0.15;
const LIGHT_TEXT_MIN = 0.3;
const CONTRAST_MIN = 4.5;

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

const contrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

/** Background: logged in (German UI) → Design → Dunkel → Analyse → Verläufe. */
async function background(page: Page, loginAs: (user: string) => Promise<void>) {
  await page.goto('/login');
  await page.evaluate(() => localStorage.removeItem('emd-locale'));
  await loginAs('admin');
  await page.getByRole('button', { name: 'Design' }).click();
  await page.getByRole('menuitemradio', { name: 'Dunkel' }).click();
  await expect(page.locator('html')).toHaveClass(/\bdark\b/);
  await page.locator('aside nav a', { hasText: /^Analyse$/ }).click();
  await page.waitForURL((u) => u.pathname === '/analysis');
  const tab = page.locator('[role="tab"][aria-controls="analysis-tab-trajectories"]');
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
}

test('[AT-M-010] Drawer Einstellungen ist dunkel und lesbar', async ({ page, loginAs }) => {
  await background(page, loginAs);

  // When I click "Diagramm-Anzeige"
  const button = page.getByRole('button', { name: 'Diagramm-Anzeige' });
  await expect(button).toBeVisible({ timeout: 30_000 });
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');

  // Then the drawer "Einstellungen" has a dark background
  const drawer = page.getByRole('complementary', { name: 'Einstellungen' });
  await expect(drawer).toBeVisible();
  await expect.poll(async () => (await drawer.boundingBox())?.x ?? -1, { message: 'drawer slid in' })
    .toBeLessThan(page.viewportSize()!.width);
  const d = await look(drawer);
  expect(d.bg, `drawer "Einstellungen": background luminance (dark ≤ ${DARK_BG_MAX}) — ${d.desc}`).toBeLessThanOrEqual(DARK_BG_MAX);

  // And the labels "X-Achse", "Y-Metrik" and "Anzeigeebenen" are light text on that dark background and readable
  for (const name of ['X-Achse', 'Y-Metrik', 'Anzeigeebenen']) {
    const label = drawer.locator('h3').filter({ hasText: new RegExp(`^${name}$`) });
    await expect(label, `label "${name}"`).toHaveCount(1);
    await expect(label, `label "${name}"`).toBeVisible();
    const l = await look(label);
    expect(l.bg, `label "${name}": background luminance (dark ≤ ${DARK_BG_MAX}) — ${l.desc}`).toBeLessThanOrEqual(DARK_BG_MAX);
    expect(l.text, `label "${name}": text luminance (light ≥ ${LIGHT_TEXT_MIN}) — ${l.desc}`).toBeGreaterThanOrEqual(LIGHT_TEXT_MIN);
    expect(contrast(l.text, l.bg), `label "${name}": contrast ratio (readable ≥ ${CONTRAST_MIN}:1) — ${l.desc}`)
      .toBeGreaterThanOrEqual(CONTRAST_MIN);
  }
});
