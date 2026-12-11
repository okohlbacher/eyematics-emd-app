// Z0-P09 — Fälle mit kritischen Werten aus der Kohortenanalyse öffnen (acceptance/Z0/Z0-P09.feature).
// Synthetic data only.
// "Testkohorte" = saved cohort with age >= 70 (as in Z0-P22); the precondition "at least 1 case with a CRT above
// 400 µm" is checked against the synthetic bundles (public/data) with a one-year margin on the age bound.
// "the number shown before …" = the leading integer of the button's text "<n> Fälle mit kritischen Werten".
// "a list 'Fälle mit kritischen Werten' opens" = a dialog with that accessible name holding one listitem per case.
// "the pseudonym" of an entry = a pseudonym of a critical case of the synthetic bundles.
// AT-M-016 (operator amendment NF 2026-12-11) supersedes "(CRT > 400 µm)" in the label and "the highest CRT value":
// a case is critical with CRT > 400 µm, Visus < 0.1 or IOD > 21 mmHg (default thresholds); each entry shows the
// breakdown "<n>× CRT > 400 µm", "<n>× Visus < 0.1", "<n>× IOD > 21 mmHg" (parts with n > 0), which must equal
// the counts of a synthetic case with that pseudonym; entries sorted by the total, descending, then by pseudonym.
// "Einzelfallansicht of that case" = route /case/<id> with the patient header; "next to 'Pseudonym'" = a caption
// "Pseudonym" in the same container as the level-1 heading that holds the bare pseudonym (Q35 a).
import type { APIRequestContext, Locator, Page } from '@playwright/test';

import { LOINC_CRT, LOINC_IOP, LOINC_VISUS } from '../../../shared/fhirCodes';
import { getObservationsByCode } from '../../../shared/fhirQueries';
import { extractPatientCases, getAge } from '../../../shared/patientCases';
import { apiToken, bearer, localBundles } from '../../acceptance-at/helpers';
import { expect, test } from '../fixtures';

const COHORT = 'Testkohorte';
const FILTERS = { ageRange: [70, null] };
const THRESHOLD = 400;
const VISUS_THRESHOLD = 0.1;
const IOP_THRESHOLD = 21;
const BUTTON_TEXT = 'Fälle mit kritischen Werten';
const LIST_NAME = 'Fälle mit kritischen Werten';

interface Breakdown {
  crt: number;
  visus: number;
  iop: number;
}

/** AT-M-016: number of critical CRT, Visus and IOD measurements per critical case, keyed by pseudonym. */
function criticalByPseudonym(): Map<string, Breakdown[]> {
  const cases = extractPatientCases(localBundles() as unknown as Parameters<typeof extractPatientCases>[0]);
  const values = (c: (typeof cases)[number], code: string): number[] =>
    getObservationsByCode(c.observations, code)
      .map((o) => o.valueQuantity?.value)
      .filter((v): v is number => typeof v === 'number');
  const out = new Map<string, Breakdown[]>();
  for (const c of cases) {
    const b: Breakdown = {
      crt: values(c, LOINC_CRT).filter((v) => v > THRESHOLD).length,
      visus: values(c, LOINC_VISUS).filter((v) => v < VISUS_THRESHOLD).length,
      iop: values(c, LOINC_IOP).filter((v) => v > IOP_THRESHOLD).length,
    };
    if (b.crt + b.visus + b.iop === 0) continue;
    out.set(c.pseudonym, [...(out.get(c.pseudonym) ?? []), b]);
  }
  return out;
}

/** The breakdown an entry shows; a missing part counts 0. */
function breakdownOf(text: string): Breakdown {
  const count = (re: RegExp): number => Number(re.exec(text)?.[1] ?? 0);
  return {
    crt: count(new RegExp(`(\\d+)× CRT > ${THRESHOLD} µm`)),
    visus: count(new RegExp(`(\\d+)× Visus < ${String(VISUS_THRESHOLD).replace('.', '[.,]')}(?![\\d])`)),
    iop: count(new RegExp(`(\\d+)× IOD > ${IOP_THRESHOLD} mmHg`)),
  };
}

async function seedCohort(request: APIRequestContext): Promise<void> {
  const headers = bearer(await apiToken(request, 'klinikleitung'));
  const list = await request.get('/api/data/saved-searches', { headers });
  expect(list.status()).toBe(200);
  const { savedSearches } = (await list.json()) as { savedSearches: { id: string; name: string }[] };
  for (const s of savedSearches.filter((x) => x.name === COHORT)) {
    expect((await request.delete(`/api/data/saved-searches/${s.id}`, { headers })).status()).toBe(200);
  }
  const created = await request.post('/api/data/saved-searches', { headers, data: { name: COHORT, filters: FILTERS } });
  expect(created.status()).toBe(201);
}

async function openCohortAnalysis(page: Page): Promise<void> {
  await page.goto('/cohort');
  await page.getByRole('button', { name: /^Gespeicherte Suchen/ }).click();
  const row = page.locator('div.rounded-lg').filter({ has: page.getByText(COHORT, { exact: true }) });
  await expect(row).toHaveCount(1);
  await row.getByRole('button', { name: 'Outcomes anzeigen', exact: true }).click();
  await page.waitForURL(/\/analysis\?/);
  await expect(page.getByTestId('analysis-active-cohort')).toContainText(COHORT);
}

function criticalButton(page: Page): Locator {
  return page.getByRole('button', { name: new RegExp(`^\\d+ ${BUTTON_TEXT.replace(/[()]/g, '\\$&')}$`) });
}

function criticalList(page: Page): Locator {
  return page.getByRole('dialog', { name: LIST_NAME, exact: true });
}

async function openCriticalList(page: Page): Promise<Locator> {
  await criticalButton(page).click();
  const dialog = criticalList(page);
  await expect(dialog).toBeVisible();
  return dialog;
}

test.beforeEach(async ({ page, request, loginAs }) => {
  const cases = extractPatientCases(localBundles() as unknown as Parameters<typeof extractPatientCases>[0]);
  const precondition = cases.some(
    (c) =>
      getAge(c.birthDate) >= 71 &&
      getObservationsByCode(c.observations, LOINC_CRT).some((o) => (o.valueQuantity?.value ?? 0) > THRESHOLD),
  );
  expect(precondition, `"${COHORT}" contains a case with CRT > ${THRESHOLD} µm`).toBe(true);
  await seedCohort(request);
  await loginAs('klinikleitung');
  await openCohortAnalysis(page);
});

test('[Z0-P09] Anzahl kritischer Fälle ist bedienbar', async ({ page }) => {
  await expect(criticalButton(page)).toHaveCount(1);
  await expect(criticalButton(page)).toBeVisible();
});

test('[Z0-P09] Liste der kritischen Fälle', async ({ page }) => {
  const shown = Number(/^(\d+)/.exec((await criticalButton(page).innerText()).trim())![1]);
  expect(shown).toBeGreaterThan(0);

  const dialog = await openCriticalList(page);
  const entries = dialog.getByRole('listitem');
  await expect(entries).toHaveCount(shown);

  // AT-M-016: entries show the breakdown of critical measurements instead of the highest CRT.
  const known = criticalByPseudonym();
  const totals: { pseudonym: string; total: number }[] = [];
  for (const text of await entries.allInnerTexts()) {
    const pseudonym = [...known.keys()].find((p) => text.includes(p));
    expect(pseudonym, `entry "${text}" shows the pseudonym of a critical case`).toBeDefined();
    const parts = breakdownOf(text);
    const total = parts.crt + parts.visus + parts.iop;
    expect(total, `entry "${text}" shows a breakdown of critical measurements`).toBeGreaterThan(0);
    expect(known.get(pseudonym!), `entry "${text}" shows the breakdown of its case`).toContainEqual(parts);
    totals.push({ pseudonym: pseudonym!, total });
  }
  const sorted = [...totals].sort((a, b) => b.total - a.total || a.pseudonym.localeCompare(b.pseudonym));
  expect(totals, 'entries sorted by critical measurements, descending, then pseudonym (AT-M-016)').toEqual(sorted);
});

test('[Z0-P09] Vollständige Fallansicht aus der Liste öffnen', async ({ page }) => {
  const dialog = await openCriticalList(page);
  const first = dialog.getByRole('listitem').first();
  const known = [...criticalByPseudonym().keys()];
  const entryText = await first.innerText();
  const pseudonym = known.find((p) => entryText.includes(p));
  expect(pseudonym).toBeDefined();

  await first.getByRole('button', { name: 'Vollständige Fallansicht' }).click();
  await page.waitForURL(/\/case\/[^/?#]+/);
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toHaveText(pseudonym!);
  await expect(heading.locator('xpath=..').getByText('Pseudonym', { exact: true })).toBeVisible();
});

test('[Z0-P09] Zurück zur Kohortenanalyse', async ({ page }) => {
  const dialog = await openCriticalList(page);
  await dialog.getByRole('listitem').first().getByRole('button', { name: 'Vollständige Fallansicht' }).click();
  await page.waitForURL(/\/case\/[^/?#]+/);

  await page.getByRole('button', { name: 'Zurück', exact: true }).click();
  await page.waitForURL(/\/analysis\?/);
  await expect(page.getByRole('heading', { level: 1, name: 'Kohortenanalyse' })).toBeVisible();
  await expect(page.getByTestId('analysis-active-cohort')).toContainText(COHORT);
});
