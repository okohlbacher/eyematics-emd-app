// Acceptance-defect test AT-M-008 (acceptance/AT/AT-M-008.feature): the overview card „Vollzähligkeit“ on
// Dokumentationsqualität follows the same definition as the site column, also under a time filter (UIR-DOCQ-011).
// Synthetic data only.
// Operationalisation [assessment]:
// - "the card Vollzähligkeit" = the first KPI card on /doc-quality (label „Vollzähligkeit“); its value is the large
//   percentage ("14%" in the UI — the feature's "14 %" is read as the number 14).
// - "the column Vollzähligkeit of the site table" = the ScoreBadge values in the column headed „Vollzähligkeit“ of
//   the per-site table below the chart; comparisons use the rounded percentages as displayed.
// - The interface is German (stored locale cleared).
import type { Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';

test.describe.configure({ timeout: 60_000 });

const percent = (text: string): number => {
  const m = /(\d+)\s*%/.exec(text);
  expect(m, `percentage in "${text}"`).not.toBeNull();
  return Number(m![1]);
};

function card(page: Page) {
  return page
    .locator('div.rounded-xl.border')
    .filter({ has: page.locator('div.text-2xl') })
    .filter({ has: page.getByText('Vollzähligkeit', { exact: true }) });
}

async function cardValue(page: Page): Promise<number> {
  await expect(card(page)).toHaveCount(1);
  return percent(await card(page).locator('div.text-2xl').innerText());
}

async function siteColumn(page: Page): Promise<number[]> {
  const table = page.locator('table').filter({ has: page.locator('th', { hasText: /^Vollzähligkeit$/ }) });
  await expect(table).toHaveCount(1);
  const headers = (await table.locator('thead th').allInnerTexts()).map((s) => s.trim());
  const col = headers.indexOf('Vollzähligkeit');
  expect(col, 'column Vollzähligkeit').toBeGreaterThanOrEqual(0);
  const cells = await table.locator(`tbody tr td:nth-child(${col + 1})`).allInnerTexts();
  expect(cells.length, 'site rows').toBeGreaterThan(0);
  return cells.map(percent);
}

async function expectWithinSiteRange(page: Page): Promise<{ overview: number; sites: number[] }> {
  const overview = await cardValue(page);
  const sites = await siteColumn(page);
  const lo = Math.min(...sites);
  const hi = Math.max(...sites);
  expect(overview, `overview ${overview} % vs. site values ${sites.join(', ')} %`).toBeGreaterThanOrEqual(lo);
  expect(overview, `overview ${overview} % vs. site values ${sites.join(', ')} %`).toBeLessThanOrEqual(hi);
  return { overview, sites };
}

test.beforeEach(async ({ page, loginAs }) => {
  // Background: logged in as "admin", "Dokumentationsqualität" open
  await page.goto('/login');
  await page.evaluate(() => localStorage.removeItem('emd-locale'));
  await loginAs('admin');
  await page.goto('/doc-quality');
  await expect(page.getByRole('heading', { name: 'Dokumentationsqualität', level: 1 })).toBeVisible();
});

test('[AT-M-008] Ohne Filter bleiben Übersicht und Standorte konsistent', async ({ page }) => {
  // Then the card "Vollzähligkeit" shows "14 %"
  expect(await cardValue(page)).toBe(14);
  // And it lies between the lowest and the highest site value
  await expectWithinSiteRange(page);
});

test('[AT-M-008] Unter Zeitfilter folgt die Übersicht derselben Definition', async ({ page }) => {
  // When I choose "Zeitraum" → "Letztes Jahr"
  await page.getByRole('button', { name: 'Zeitraum', exact: true }).click();
  await page.getByRole('button', { name: 'Letztes Jahr', exact: true }).click();
  await expect(page.getByText('Letztes Jahr', { exact: true }).locator('xpath=self::span')).toBeVisible();

  // Then the card lies between the lowest and the highest site value
  const { overview, sites } = await expectWithinSiteRange(page);
  // And it does not show "100 %" while every site shows less
  if (sites.every((s) => s < 100)) expect(overview, 'overview card under „Letztes Jahr“').not.toBe(100);
});
