// Acceptance-defect test AT-M-016 (acceptance/AT/AT-M-016.feature): critical cases cover CRT, Visus and IOD
// (UIR-AGG-007, UIR-AGG-008, UIR-AGG-021, UIR-AGG-022, UIR-TRAJ-010, UIR-TRAJ-081, UIR-TRAJ-082). Synthetic data only.
// Operationalisation [assessment]:
// - "Klinische Schwellenwerte shows …" = the inputs labelled with those names on /settings hold 400, 0.1 and 21.
// - "I open Analyse → Aggregiert with Alle Patienten" = /analysis without a cohort parameter, tab "Aggregiert"
//   selected, the active-cohort line (data-testid "analysis-active-cohort") names "Alle Patienten".
// - "a red button 'N Fälle mit kritischen Werten'" = a button whose accessible name is exactly "<N> Fälle mit kritischen
//   Werten" and whose rendered text colour (normalised through a canvas; Tailwind v4 emits oklch) is red.
// - "an entry" = a listitem of the dialog with that accessible name; "the <n>× values" = the counts in its text
//   "<n>× CRT > 400 µm", "<n>× Visus < 0.1", "<n>× IOD > 21 mmHg" (missing part = 0). Each entry's breakdown must
//   equal the count of measurements beyond the threshold of the synthetic case (public/data) with that pseudonym.
// - "a smaller N than with 21" = the button's N after the change is smaller than the N read in the Background.
//   The changed threshold is restored to 21 through the same card afterwards (the /data volume persists).
// - "Kohorten vergleichen" = the compare control of the Aggregiert tab; the saved cohorts "AMD-Test" (SNOMED 267718000)
//   and "DR" (SNOMED 312898008) belong to the logged-in user `admin` and are re-created via the API on each run (as in
//   AT-M-009). Opening the drawer from "Alle Patienten" preselects "Alle Patienten" (Z0-P05); it stays selected.
//   "a case of the cohort DR" = a synthetic case matching the saved filter (shared applyFilters).
// - "the chart" in Verläufe = the CRT card "OD + OS" (`outcomes-panel-combined`), one series per case (as in Z0-P12);
//   "a highlighted per-patient curve" = one `[data-critical="true"]` series; "the curve of EM-UKA-0002" = the one with
//   data-patient-id "EM-UKA-0002"; "the legend contains …" = a `.legendtext` entry with exactly that text.
import type { APIRequestContext, Locator, Page } from '@playwright/test';

import { LOINC_CRT, LOINC_IOP, LOINC_VISUS } from '../../shared/fhirCodes';
import { getObservationsByCode } from '../../shared/fhirQueries';
import { applyFilters, extractPatientCases } from '../../shared/patientCases';
import type { CohortFilter } from '../../shared/types/fhir';
import { expect, test } from '../acceptance/fixtures';
import { apiToken, bearer, localBundles } from './helpers';

test.describe.configure({ timeout: 120_000 });

const LABEL = 'Fälle mit kritischen Werten';
const IOD_CASE = 'EM-UKA-0002';
const DEFAULTS = { crt: 400, visus: 0.1, iop: 21 };
type Thresholds = typeof DEFAULTS;

const COHORTS: Record<'AMD-Test' | 'DR', CohortFilter> = {
  'AMD-Test': { diagnosis: ['267718000'] },
  DR: { diagnosis: ['312898008'] },
};

// ---- Synthetic expectations ----------------------------------------------------------------------------------------

interface Breakdown { crt: number; visus: number; iop: number }

function syntheticCases() {
  return extractPatientCases(localBundles() as unknown as Parameters<typeof extractPatientCases>[0]);
}

/** Critical measurements per critical case, keyed by pseudonym (pseudonyms are unique in the synthetic data). */
function criticalByPseudonym(t: Thresholds, cases = syntheticCases()): Map<string, Breakdown> {
  const values = (c: (typeof cases)[number], code: string): number[] =>
    getObservationsByCode(c.observations, code)
      .map((o) => o.valueQuantity?.value)
      .filter((v): v is number => typeof v === 'number');
  const out = new Map<string, Breakdown>();
  for (const c of cases) {
    const b = {
      crt: values(c, LOINC_CRT).filter((v) => v > t.crt).length,
      visus: values(c, LOINC_VISUS).filter((v) => v < t.visus).length,
      iop: values(c, LOINC_IOP).filter((v) => v > t.iop).length,
    };
    if (b.crt + b.visus + b.iop > 0) out.set(c.pseudonym, b);
  }
  return out;
}

/** The breakdown an entry shows; a missing part counts 0. */
function breakdownOf(text: string, t: Thresholds): Breakdown {
  const count = (re: RegExp): number => Number(re.exec(text)?.[1] ?? 0);
  return {
    crt: count(new RegExp(`(\\d+)× CRT > ${t.crt} µm`)),
    visus: count(new RegExp(`(\\d+)× Visus < ${String(t.visus).replace('.', '\\.')}(?!\\d)`)),
    iop: count(new RegExp(`(\\d+)× IOD > ${t.iop} mmHg`)),
  };
}

// ---- Page helpers ----------------------------------------------------------------------------------------------------

function thresholdCard(page: Page): Locator {
  return page
    .locator('div.rounded-xl')
    .filter({ has: page.getByRole('heading', { level: 2, name: 'Klinische Schwellenwerte', exact: true }) });
}

async function openThresholds(page: Page): Promise<Locator> {
  await page.goto('/settings');
  const card = thresholdCard(page);
  await expect(card).toHaveCount(1);
  return card;
}

async function expectThresholds(page: Page, t: Thresholds): Promise<void> {
  const card = await openThresholds(page);
  await expect(card.getByLabel('CRT kritischer Schwellenwert (µm)', { exact: true })).toHaveValue(String(t.crt));
  await expect(card.getByLabel('Visus kritischer Schwellenwert', { exact: true })).toHaveValue(String(t.visus));
  await expect(card.getByLabel('IOD kritischer Schwellenwert (mmHg)', { exact: true })).toHaveValue(String(t.iop));
}

/**
 * Sets the IOD threshold from `from` to `value` in the card and saves. The card first renders the defaults and then
 * the loaded settings; waiting for `from` keeps the fill from racing that load (the input would read "<from><value>").
 */
async function setIodThreshold(page: Page, from: number, value: number): Promise<void> {
  const card = await openThresholds(page);
  const input = card.getByLabel('IOD kritischer Schwellenwert (mmHg)', { exact: true });
  await expect(input).toHaveValue(String(from));
  await page.waitForLoadState('networkidle');
  await input.fill(String(value));
  await expect(input).toHaveValue(String(value));
  await card.getByRole('button', { name: 'Speichern', exact: true }).click();
  await expect(page.getByText('Einstellungen gespeichert', { exact: true })).toBeVisible();
}

async function openAggregateAllPatients(page: Page): Promise<void> {
  await page.goto('/analysis');
  const tab = page.getByRole('tab', { name: 'Aggregiert', exact: true });
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('analysis-active-cohort')).toContainText('Alle Patienten');
}

/** The header button "<N> Fälle mit kritischen Werten" (compare mode: "<Kohorte>: <N> …"). */
function criticalButton(page: Page, cohort?: string): Locator {
  const prefix = cohort ? `${cohort}: ` : '';
  return page.getByRole('button', { name: new RegExp(`^${prefix}\\d+ ${LABEL}$`) });
}

/** Any header button that opens the list, whatever its label suffix. */
function anyCriticalButton(page: Page): Locator {
  return page.getByRole('button', { name: new RegExp(`^\\d+ ${LABEL}`) });
}

async function countOf(button: Locator): Promise<number> {
  await expect(button).toHaveCount(1);
  return Number(/(\d+) /.exec((await button.innerText()).trim())![1]);
}

function criticalDialog(page: Page): Locator {
  return page.getByRole('dialog', { name: LABEL, exact: true });
}

async function openList(page: Page, button: Locator = anyCriticalButton(page)): Promise<Locator> {
  await expect(button).toHaveCount(1);
  await button.click();
  const dialog = criticalDialog(page);
  await expect(dialog).toBeVisible();
  return dialog;
}

function entry(dialog: Locator, pseudonym: string): Locator {
  return dialog.getByRole('listitem').filter({ hasText: pseudonym });
}

/** Rendered text colour of `loc` as [r, g, b] (normalised through a canvas). */
async function textRgb(loc: Locator): Promise<[number, number, number]> {
  return loc.evaluate((el) => {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    ctx.fillStyle = '#000';
    ctx.fillStyle = getComputedStyle(el).color;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]] as [number, number, number];
  });
}

/** "a red button": the rendered text colour of `button` is red. */
async function expectRed(button: Locator): Promise<void> {
  const [r, g, b] = await textRgb(button);
  expect(r > 150 && r > g + 80 && r > b + 80, `button text colour rgb(${r}, ${g}, ${b}) is red`).toBe(true);
}

async function seedCohorts(request: APIRequestContext): Promise<void> {
  const headers = bearer(await apiToken(request, 'admin'));
  const list = await request.get('/api/data/saved-searches', { headers });
  expect(list.status()).toBe(200);
  const { savedSearches } = (await list.json()) as { savedSearches: { id: string; name: string }[] };
  for (const s of savedSearches.filter((x) => x.name in COHORTS)) {
    expect((await request.delete(`/api/data/saved-searches/${s.id}`, { headers })).status()).toBe(200);
  }
  for (const [name, filters] of Object.entries(COHORTS)) {
    const created = await request.post('/api/data/saved-searches', { headers, data: { name, filters } });
    expect(created.status()).toBe(201);
  }
}

// ---- Background --------------------------------------------------------------------------------------------------------

test.beforeEach(async ({ page, loginAs }) => {
  // Given I am logged in as "admin" / And the interface is German
  await page.goto('/login');
  await page.evaluate(() => localStorage.removeItem('emd-locale'));
  await loginAs('admin');
  // And "Klinische Schwellenwerte" shows 400, 0.1 and 21
  await expectThresholds(page, DEFAULTS);
  // And I open "Analyse" → "Aggregiert" with "Alle Patienten"
  await openAggregateAllPatients(page);
  await expect(page.getByRole('heading', { level: 1, name: 'Kohortenanalyse' })).toBeVisible();
});

// ---- Scenarios ---------------------------------------------------------------------------------------------------------

test('[AT-M-016] Zähler nennt keine einzelne Metrik', async ({ page }) => {
  // Then a red button "N Fälle mit kritischen Werten" is shown
  const button = criticalButton(page);
  await expect(button).toBeVisible();
  await expectRed(button);
  // And the button text does not contain "CRT > 400 µm"
  await expect(button).not.toContainText('CRT > 400 µm');
  await expect(page.getByRole('button', { name: /CRT > 400 µm/ })).toHaveCount(0);
});

test('[AT-M-016] Fall nur über IOD kritisch', async ({ page }) => {
  expect(criticalByPseudonym(DEFAULTS).get(IOD_CASE), `${IOD_CASE} is critical only by one IOD`).toEqual({
    crt: 0,
    visus: 0,
    iop: 1,
  });
  // When I click "Fälle mit kritischen Werten" / Then a dialog "Fälle mit kritischen Werten" opens
  const dialog = await openList(page);
  // And it contains an entry "EM-UKA-0002" showing "1× IOD > 21 mmHg"
  const e = entry(dialog, IOD_CASE);
  await expect(e).toHaveCount(1);
  await expect(e).toContainText('1× IOD > 21 mmHg');
  // And that entry shows neither "CRT > 400 µm" nor "Visus < 0.1"
  await expect(e).not.toContainText('CRT > 400 µm');
  await expect(e).not.toContainText('Visus < 0.1');
});

test('[AT-M-016] Aufschlüsselung und Sortierung der Liste', async ({ page }) => {
  const n = await countOf(anyCriticalButton(page));
  // When I click "Fälle mit kritischen Werten"
  const dialog = await openList(page);
  // Then the dialog has as many entries as the number N on the button
  const entries = dialog.getByRole('listitem');
  await expect(entries).toHaveCount(n);

  const known = criticalByPseudonym(DEFAULTS);
  const shown: { pseudonym: string; total: number }[] = [];
  for (const text of await entries.allInnerTexts()) {
    // And each entry shows its pseudonym and one or more of "<n>× CRT > 400 µm", "<n>× Visus < 0.1", "<n>× IOD > 21 mmHg"
    const pseudonym = [...known.keys()].find((p) => text.includes(p));
    expect(pseudonym, `entry "${text}" shows the pseudonym of a critical case`).toBeDefined();
    const parts = breakdownOf(text, DEFAULTS);
    expect(parts, `entry "${text}" shows the breakdown of its case`).toEqual(known.get(pseudonym!));
    // And no entry shows "Höchster CRT"
    expect(text, `entry "${text}"`).not.toContain('Höchster CRT');
    shown.push({ pseudonym: pseudonym!, total: parts.crt + parts.visus + parts.iop });
  }
  // And the entries are sorted by the sum of their "<n>×" values descending, equal sums by pseudonym ascending
  const sorted = [...shown].sort((a, b) => b.total - a.total || a.pseudonym.localeCompare(b.pseudonym));
  expect(shown.map((s) => s.pseudonym)).toEqual(sorted.map((s) => s.pseudonym));
});

test('[AT-M-016] Fallansicht öffnen und zurück', async ({ page }) => {
  const button = anyCriticalButton(page);
  const n = await countOf(button);
  const before = page.url();
  // Given the dialog "Fälle mit kritischen Werten" is open
  const dialog = await openList(page, button);
  // When I click "Vollständige Fallansicht" in the entry "EM-UKA-0002"
  const e = entry(dialog, IOD_CASE);
  await expect(e).toHaveCount(1);
  await e.getByRole('button', { name: 'Vollständige Fallansicht', exact: true }).click();
  // Then the case view shows "EM-UKA-0002" next to "Pseudonym"
  await page.waitForURL(/\/case\/[^/?#]+/);
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toHaveText(IOD_CASE);
  await expect(heading.locator('xpath=..').getByText('Pseudonym', { exact: true })).toBeVisible();
  // When I click "Zurück"
  await page.getByRole('button', { name: 'Zurück', exact: true }).click();
  // Then "Kohortenanalyse" is shown with the same URL as before
  await page.waitForURL(/\/analysis/);
  await expect(page.getByRole('heading', { level: 1, name: 'Kohortenanalyse' })).toBeVisible();
  expect(page.url()).toBe(before);
  // And the button "N Fälle mit kritischen Werten" shows the same N as before
  expect(await countOf(anyCriticalButton(page))).toBe(n);
});

test('[AT-M-016] Schwelle aus den Einstellungen', async ({ page }) => {
  const n21 = await countOf(anyCriticalButton(page));
  const t30 = { ...DEFAULTS, iop: 30 };
  let changed = false;
  try {
    // Given I set "IOD kritischer Schwellenwert (mmHg)" to 30 and click "Speichern"
    await setIodThreshold(page, DEFAULTS.iop, 30);
    changed = true;
    // When I reload, open "Analyse" → "Aggregiert" with "Alle Patienten" and click "Fälle mit kritischen Werten"
    await page.reload();
    await expectThresholds(page, t30);
    await openAggregateAllPatients(page);
    const button = anyCriticalButton(page);
    const n30 = await countOf(button);
    const dialog = await openList(page, button);
    await expect(dialog.getByRole('listitem')).toHaveCount(n30);
    // Then the dialog contains no entry "EM-UKA-0002"
    await expect(entry(dialog, IOD_CASE)).toHaveCount(0);
    // And no entry shows "IOD >"
    for (const text of await dialog.getByRole('listitem').allInnerTexts()) {
      expect(text, `entry "${text}"`).not.toContain('IOD >');
    }
    // And the button shows a smaller N than with 21
    expect(n30).toBeLessThan(n21);
    expect(n30).toBe(criticalByPseudonym(t30).size);
  } finally {
    if (changed) {
      await setIodThreshold(page, 30, DEFAULTS.iop);
      await expectThresholds(page, DEFAULTS);
    }
  }
});

test('[AT-M-016] Vergleichsmodus mit Zähler und Liste je Kohorte', async ({ page, request }) => {
  // Given the saved cohorts "AMD-Test" and "DR" exist
  await seedCohorts(request);
  await page.reload();
  const tab = page.getByRole('tab', { name: 'Aggregiert', exact: true });
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  // When I open "Kohorten vergleichen" and select "AMD-Test" and "DR"
  await page.getByRole('button', { name: 'Kohorten vergleichen', exact: true }).click();
  const drawer = page.getByRole('complementary', { name: 'Kohorten vergleichen', exact: true });
  const option = (name: string) =>
    drawer
      .locator('label')
      .filter({ has: page.locator('[data-compare-option-label]', { hasText: new RegExp(`^${name} \\(N=`) }) })
      .getByRole('checkbox');
  await expect(option('Alle Patienten')).toBeChecked();
  for (const name of ['AMD-Test', 'DR']) {
    await option(name).check();
    await expect(option(name)).toBeChecked();
  }
  await page.keyboard.press('Escape');
  // Then there is one red button "AMD-Test: N Fälle mit kritischen Werten" and one "DR: N Fälle mit kritischen Werten"
  const amdButton = criticalButton(page, 'AMD-Test');
  await expect(amdButton).toHaveCount(1);
  await expectRed(amdButton);
  const drButton = criticalButton(page, 'DR');
  await expect(drButton).toHaveCount(1);
  await expectRed(drButton);
  const n = await countOf(drButton);
  // When I click "DR: N Fälle mit kritischen Werten"
  const dialog = await openList(page, drButton);
  // Then the dialog shows "DR" and as many entries as that N
  await expect(dialog.getByText('DR', { exact: true })).toBeVisible();
  const entries = dialog.getByRole('listitem');
  await expect(entries).toHaveCount(n);
  // And every entry is a case of the cohort "DR"
  const drPseudonyms = new Set(applyFilters(syntheticCases(), COHORTS.DR).map((c) => c.pseudonym));
  const drCritical = criticalByPseudonym(DEFAULTS, applyFilters(syntheticCases(), COHORTS.DR));
  for (const text of await entries.allInnerTexts()) {
    const pseudonym = /EM-[A-Z]+-\d+/.exec(text)?.[0];
    expect(pseudonym, `entry "${text}" shows a pseudonym`).toBeDefined();
    expect(drPseudonyms.has(pseudonym!), `entry "${text}" is a case of "DR"`).toBe(true);
  }
  expect(n).toBe(drCritical.size);
});

test('[AT-M-016] Hervorhebung in Verläufe nutzt dieselbe Definition', async ({ page }) => {
  // Given I note the number N on the button "N Fälle mit kritischen Werten"
  const n = await countOf(anyCriticalButton(page));
  // When I open "Verläufe", open the metric tab "CRT" and tick "Fälle mit kritischen Werten hervorheben"
  const tab = page.getByRole('tab', { name: 'Verläufe', exact: true });
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  await page.getByTestId('metric-tab-crt').click();
  await expect(page.getByTestId('metric-tab-crt')).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('button', { name: 'Diagramm-Anzeige', exact: true }).click();
  const settings = page.getByRole('complementary', { name: 'Einstellungen', exact: true });
  const box = settings.getByRole('checkbox', { name: 'Fälle mit kritischen Werten hervorheben', exact: true });
  await box.check();
  await expect(box).toBeChecked();
  await page.keyboard.press('Escape');
  // Then the chart shows N highlighted per-patient curves
  const card = page
    .getByTestId('analysis-tab-trajectories')
    .locator('[data-testid="outcomes-panel-combined"][role="img"]');
  await expect(card).toBeVisible({ timeout: 60_000 });
  const highlighted = card.locator('[data-critical="true"]');
  await expect(highlighted).toHaveCount(n, { timeout: 60_000 });
  // And the curve of "EM-UKA-0002" is highlighted
  await expect(card.locator(`[data-critical="true"][data-patient-id="${IOD_CASE}"]`)).toHaveCount(1);
  // And the legend contains "Fälle mit kritischen Werten"
  await expect(card.locator('.legendtext').filter({ hasText: new RegExp(`^${LABEL}$`) })).toHaveCount(1);
});
