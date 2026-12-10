// Acceptance-defect test AT-M-007 (acceptance/AT/AT-M-007.feature): „Bestätigen“ beurteilt genau eine Zeile
// (UIR-QUAL-025). Synthetic data only.
// Operationalisation [assessment]:
// - Case "EM-UKC-0004" (synthetic Chemnitz bundle, case id pat-ukc-0004) has two "Visual acuity" observations on
//   2024-03-20 (one per eye): values 0.28 and 0.38 — "the other row" is the 0.38 row.
// - "shows bestätigt" / "shows Offen" = the row's status pill (aria-label "Status: bestätigt" / "Status: Offen").
// - Background "Fortschritt: 0 / 24 beurteilt": review state is stored per user on the server and survives between
//   runs on the same /data volume, so the test removes admin's flags of this case through the data API first and
//   restores admin's original flags afterwards (finally).
// - The interface is German (stored locale cleared).
import type { Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';
import { apiToken, bearer } from './helpers';

test.describe.configure({ timeout: 90_000 });

const USER = 'admin';
const PSEUDONYM = 'EM-UKC-0004';
const CASE_ID = 'pat-ukc-0004';

interface Flag { caseId: string; parameter: string; errorType: string; status: string }

const measurementRows = (page: Page) => page.locator('table.table-fixed tbody tr');

/** Measurement row by parameter, date and value (value cell = "<value> <unit>"). */
function row(page: Page, label: string, date: string, value: string) {
  const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return measurementRows(page)
    .filter({ has: page.locator('td:nth-child(1)', { hasText: new RegExp(`^${esc(label)}$`) }) })
    .filter({ has: page.locator('td:nth-child(2)', { hasText: new RegExp(`^${esc(date)}$`) }) })
    .filter({ has: page.locator('td:nth-child(3)', { hasText: new RegExp(`^${esc(value)}(\\s|$)`) }) });
}

test('[AT-M-007] Nur die geklickte Zeile wird bestätigt', async ({ page, loginAs, request }) => {
  const token = await apiToken(request, USER);
  const all = ((await (await request.get('/api/data/quality-flags', { headers: bearer(token) })).json()) as { qualityFlags: Flag[] }).qualityFlags;
  const clean = await request.put('/api/data/quality-flags', {
    headers: bearer(token),
    data: { qualityFlags: all.filter((f) => f.caseId !== CASE_ID) },
  });
  expect(clean.status(), 'precondition: no review verdicts on the case').toBe(200);

  try {
    // Background
    await page.goto('/login');
    await page.evaluate(() => localStorage.removeItem('emd-locale'));
    await loginAs(USER);
    await page.goto('/quality');
    await expect(page.getByRole('heading', { name: 'Datenqualität', level: 1 })).toBeVisible();
    await page.locator('button').filter({ has: page.locator('p.font-mono', { hasText: new RegExp(`^${PSEUDONYM}$`) }) }).click();
    await expect(page.locator('h3', { hasText: new RegExp(`^${PSEUDONYM}$`) })).toBeVisible();
    await expect(page.getByText('Fortschritt: 0 / 24 beurteilt')).toBeVisible();

    const clicked = row(page, 'Visual acuity', '2024-03-20', '0.28');
    const other = row(page, 'Visual acuity', '2024-03-20', '0.38');
    await expect(clicked).toHaveCount(1);
    await expect(other).toHaveCount(1);
    await expect(other.locator('[aria-label="Status: Offen"]')).toBeVisible();

    // When I click "Bestätigen" in the row "Visual acuity" "2024-03-20" with the value "0.28"
    await clicked.getByRole('button', { name: /^Bestätigen/ }).click();

    // Then that row shows "bestätigt"
    await expect(clicked.locator('[aria-label="Status: bestätigt"]')).toBeVisible();
    // And the other row "Visual acuity" "2024-03-20" still shows "Offen"
    await expect(other.locator('[aria-label="Status: Offen"]'), 'the other same-day row stays open').toBeVisible();
    await expect(other.locator('[aria-label="Status: bestätigt"]')).toHaveCount(0);
    // And the case shows "Fortschritt: 1 / 24 beurteilt"
    await expect(page.getByText('Fortschritt: 1 / 24 beurteilt')).toBeVisible();
  } finally {
    await request.put('/api/data/quality-flags', { headers: bearer(token), data: { qualityFlags: all } });
  }
});
