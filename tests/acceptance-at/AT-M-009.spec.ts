// Acceptance-defect test AT-M-009 (acceptance/AT/AT-M-009.feature): deselecting a comparison down to one cohort
// shows that cohort (UIR-TRAJ-032). Synthetic data only.
// Operationalisation [assessment]:
// - "the saved cohorts DR with 19 patients and AMD-Test" = saved searches of the participant account `klinikleitung`
//   (re-created via the API on each run): "DR" = diagnosis Diabetische Retinopathie (SNOMED 312898008, 19 patients in
//   the synthetic data), "AMD-Test" = diagnosis AMD (SNOMED 267718000).
// - "Kohorten vergleichen" = the compare drawer of the Verläufe tab (aside with that accessible name); its option rows
//   carry the label "<Name> (N=<n> Patient:innen)" in [data-compare-option-label].
// - "the URL contains cohorts=<DR> only" = the query parameter `cohorts` equals the id of "DR" alone.
// - "the view" = the active-cohort line of the analysis header (data-testid "analysis-active-cohort"), the patient count
//   in the header, and the Verläufe heading with its subtitle (data-testid "outcomes-subtitle"). The drawer itself
//   legitimately lists the option "Alle Patienten" and is not part of "the view".
import type { APIRequestContext, Locator, Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';
import { apiToken, bearer } from './helpers';

test.describe.configure({ timeout: 60_000 });

const COHORTS = {
  DR: { diagnosis: ['312898008'] },
  'AMD-Test': { diagnosis: ['267718000'] },
} as const;
type CohortName = keyof typeof COHORTS;

/** Background: exactly one saved cohort per name; returns their ids. */
async function seedCohorts(request: APIRequestContext): Promise<Record<CohortName, string>> {
  const headers = bearer(await apiToken(request, 'klinikleitung'));
  const list = await request.get('/api/data/saved-searches', { headers });
  expect(list.status()).toBe(200);
  const { savedSearches } = (await list.json()) as { savedSearches: { id: string; name: string }[] };
  for (const s of savedSearches.filter((x) => x.name in COHORTS)) {
    expect((await request.delete(`/api/data/saved-searches/${s.id}`, { headers })).status()).toBe(200);
  }
  const ids = {} as Record<CohortName, string>;
  for (const [name, filters] of Object.entries(COHORTS) as [CohortName, unknown][]) {
    const created = await request.post('/api/data/saved-searches', { headers, data: { name, filters } });
    expect(created.status()).toBe(201);
    const body = (await created.json()) as { id?: string; savedSearch?: { id: string } };
    ids[name] = body.id ?? body.savedSearch!.id;
  }
  return ids;
}

function compareDrawer(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Kohorten vergleichen', exact: true });
}

function optionBox(drawer: Locator, name: string): Locator {
  return drawer
    .locator('label')
    .filter({ has: drawer.page().locator('[data-compare-option-label]', { hasText: new RegExp(`^${name} \\(N=`) }) })
    .getByRole('checkbox');
}

let ids: Record<CohortName, string>;

test.beforeEach(async ({ page, request, loginAs }) => {
  // Given I am logged in / And the saved cohorts "DR" with 19 patients and "AMD-Test" exist
  ids = await seedCohorts(request);
  await page.goto('/login');
  await page.evaluate(() => localStorage.removeItem('emd-locale'));
  await loginAs('klinikleitung');
  // And I open "/analysis?tab=trajectories&cohorts=<DR>,<AMD-Test>" without a "cohort=" parameter
  await page.goto(`/analysis?tab=trajectories&cohorts=${ids.DR},${ids['AMD-Test']}`);
  await expect(page.getByTestId('outcomes-subtitle')).toContainText('2 Kohorten');
});

test('[AT-M-009] Verbleibende Kohorte wird als Einzelkohorte angezeigt', async ({ page }) => {
  // When I open "Kohorten vergleichen" and untick "AMD-Test"
  await page.getByRole('button', { name: 'Kohorten vergleichen', exact: true }).click();
  const d = compareDrawer(page);
  await expect(optionBox(d, 'AMD-Test')).toBeChecked();
  await expect(optionBox(d, 'DR')).toBeChecked();
  await optionBox(d, 'AMD-Test').uncheck();
  await expect(optionBox(d, 'AMD-Test')).not.toBeChecked();

  // Then the URL contains "cohorts=<DR>" only
  await expect.poll(() => new URL(page.url()).searchParams.get('cohorts')).toBe(ids.DR);
  expect(new URL(page.url()).searchParams.get('cohort')).toBeNull();

  // And the view shows the cohort "DR" with "19" patients
  const active = page.getByTestId('analysis-active-cohort');
  await expect(active).toContainText('Aktive Kohorte: DR');
  await expect(active.locator('xpath=following-sibling::p[1]')).toContainText('· 19 Patient:innen');
  await expect(page.getByRole('heading', { level: 2, name: 'DR', exact: true })).toBeVisible();
  await expect(page.getByTestId('outcomes-subtitle')).toContainText('19 Patient:innen');

  // And the view does not show "Alle Patienten"
  await expect(active).not.toContainText('Alle Patienten');
  await expect(page.getByRole('heading', { level: 2, name: 'Alle Patienten' })).toHaveCount(0);
  await expect(page.locator('#analysis-cohort-select option:checked')).not.toHaveText('Alle Patienten');
});
