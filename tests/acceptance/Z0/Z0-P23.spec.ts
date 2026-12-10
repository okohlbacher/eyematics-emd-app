// Z0-P23 — Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen (acceptance/Z0/Z0-P23.feature).
// Synthetic data only.
// Readings (PLAN Z0-P23 §5 and the binding answers C8, C11, C15, Q17, Q18, Q21, Q22, Q31, Q32):
// - "the drawer 'Kohorten vergleichen'" = the aside with that accessible name (Z0-P05). Each option row carries its
//   visible label "<Name> (N=<n> Patient:innen)" in [data-compare-option-label]; the primary row's marker
//   "Basis-Kohorte (fest)" is a separate badge, so the label format holds for every option.
// - "the legend" (Aggregiert and Verläufe) = the cohort legend entries `.legend .legendtext` (Z0-P05/Z0-P22); each entry
//   sits in an `li` with a colour swatch [data-legend-swatch].
// - "the diagnosis chart shows N cohorts" = N [data-cohort-series] groups in the card data-testid "compare-diagnosis";
//   "the age-versus-visus chart shows N series" = N Recharts scatter series (`.recharts-scatter`) in "compare-age-visus"
//   whose legend names them.
// - Axis labels are the visible SVG axis titles (`.recharts-label`). The case view's Visus/CRT chart is
//   data-testid "visus-crt-chart" (Q31: logMAR there).
// - Series hooks: Recharts className "series-median" (Verläufe median), "series-visus"/"series-crt" (case view).
// - Tooltips use one shared box data-testid "chart-tooltip": one [data-tooltip-heading] line, rows [data-tooltip-row].
// - The case-view selection (Q22) is an analogous panel: aside named "Vergleichskohorte wählen", opened by the button
//   "Kohorten vergleichen", "Alle Patienten" first; since Z0-R1-F1 / Q55 a checkbox options of which at most one is
//   ticked (ticking another replaces it), Q56 b heading kept, Q57 a hint pattern. Since Z0-R2-F1 (Q61 a, Q62 a, C18)
//   there is no header checkbox "Kohorten-Referenz anzeigen": the cohort reference is shown exactly while a cohort is
//   ticked, unticking it removes the reference, none is ticked when a case opens, and on a change of case the ticked
//   cohort stays ticked if the new case belongs to it. "a legend entry starting with 'Kohorte'" = an `li` of a Recharts
//   legend (`.recharts-legend-wrapper li`) on the case page whose text starts with "Kohorte" (as in Z0-P15).
// - Performance: time from the click on "Streuband (IQR)" until the IQR bands (`.recharts-area` in the Verläufe panels)
//   have changed and a frame has been painted, measured in the page with performance.now().
import type { APIRequestContext, Locator, Page } from '@playwright/test';

import { extractPatientCases } from '../../../shared/patientCases';
import {
  apiToken, bearer, cohortCount, filterGroup, hoverUntilTooltip, localBundles, waitForStableRects,
} from '../../acceptance-at/helpers';
import { expect, test } from '../fixtures';

const COHORTS = {
  Testkohorte: { ageRange: [70, null] },
  Vergleichskohorte: { ageRange: [null, 60] },
} as const;
type CohortName = keyof typeof COHORTS;

const OPTION_FORMAT = /^.+ \(N=\d+ Patient:innen\)$/;

/** Background: exactly one saved cohort per name. */
async function seedCohorts(request: APIRequestContext): Promise<void> {
  const headers = bearer(await apiToken(request, 'klinikleitung'));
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

function savedRow(page: Page, name: CohortName): Locator {
  return page.locator('div.rounded-lg').filter({ has: page.getByText(name, { exact: true }) });
}

async function openCohortAnalysis(page: Page, name: CohortName): Promise<void> {
  await page.goto('/cohort');
  await page.getByRole('button', { name: /^Gespeicherte Suchen/ }).click();
  await expect(savedRow(page, name)).toHaveCount(1);
  await savedRow(page, name).getByRole('button', { name: 'Outcomes anzeigen', exact: true }).click();
  await page.waitForURL(/\/analysis\?/);
  await expect(page.getByTestId('analysis-active-cohort')).toContainText(name);
}

async function openTab(page: Page, name: 'Verläufe' | 'Aggregiert'): Promise<void> {
  await page.getByRole('tab', { name, exact: true }).click();
  await expect(page.getByRole('tab', { name, exact: true })).toHaveAttribute('aria-selected', 'true');
}

function aggregatePanel(page: Page): Locator {
  return page.getByTestId('analysis-tab-aggregate');
}

function trajectoriesPanel(page: Page): Locator {
  return page.getByTestId('analysis-tab-trajectories');
}

function compareButton(page: Page): Locator {
  return page.getByRole('button', { name: 'Kohorten vergleichen', exact: true });
}

function compareDrawer(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Kohorten vergleichen', exact: true });
}

function caseCompareDrawer(page: Page): Locator {
  return page.getByRole('complementary', { name: 'Vergleichskohorte wählen', exact: true });
}

function optionLabels(drawer: Locator): Locator {
  return drawer.locator('[data-compare-option-label]');
}

function optionRow(drawer: Locator, name: string): Locator {
  return drawer.locator('label').filter({
    has: drawer.page().locator('[data-compare-option-label]', { hasText: new RegExp(`^${name} \\(N=`) }),
  });
}

async function openCompareDrawer(page: Page): Promise<Locator> {
  await compareButton(page).click();
  const d = compareDrawer(page);
  await expect(d.getByRole('checkbox').first()).toBeVisible();
  return d;
}

/** Compare the active cohort with exactly one other saved cohort (the preselected "Alle Patienten" is unticked). */
async function compareWith(page: Page, other: CohortName): Promise<void> {
  const d = await openCompareDrawer(page);
  const all = optionRow(d, 'Alle Patienten').getByRole('checkbox');
  // Opening the drawer from the single-cohort view preselects "Alle Patienten" through an async URL transition
  // (Z0-P05, compareSelection.ts openCompare); wait for it before unticking, otherwise the late preselection
  // re-ticks the box after the uncheck (flaky race, Z0 deviation 20).
  await expect(all).toBeChecked();
  await all.uncheck();
  await optionRow(d, other).getByRole('checkbox').check();
  await expect(optionRow(d, other).getByRole('checkbox')).toBeChecked();
  await expect(all).not.toBeChecked();
  await page.keyboard.press('Escape');
}

function legendEntry(scope: Locator, name: string): Locator {
  return scope.locator('.legend .legendtext').filter({ hasText: new RegExp(`^${name}\\b`) });
}

async function legendSwatchColour(scope: Locator, name: string): Promise<string> {
  const entry = legendEntry(scope, name).first();
  await expect(entry).toBeVisible();
  const swatch = entry.locator('xpath=ancestor::li[1]').locator('[data-legend-swatch]').first();
  return swatch.evaluate((el) => getComputedStyle(el).backgroundColor);
}

/** A case of "Testkohorte": Kohortenbildung → load the saved cohort → first table row. */
async function openCaseOfTestkohorte(page: Page): Promise<void> {
  await page.goto('/cohort');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();
  await page.getByRole('button', { name: /^Gespeicherte Suchen/ }).click();
  await savedRow(page, 'Testkohorte').getByRole('button', { name: 'Kohorte „Testkohorte“ laden', exact: true }).click();
  await expect(page.getByText('Geladene Kohorte: Testkohorte', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Detailansicht', exact: true }).click();
  await page.locator('tbody tr').first().click();
  await page.waitForURL(/\/case\//);
  await expect(page.getByTestId('visus-crt-chart')).toBeVisible();
}

/** Z0-R2-F1 (Q61 a): the case view's comparison = tick one cohort in "Kohorten vergleichen" (panel closed again). */
async function tickCaseCohort(page: Page, name: 'Testkohorte' | 'Alle Patienten'): Promise<void> {
  await compareButton(page).click();
  const box = optionRow(caseCompareDrawer(page), name).getByRole('checkbox');
  await box.check();
  await expect(box).toBeChecked();
  await page.keyboard.press('Escape');
}

function cohortLegendEntries(page: Page): Locator {
  return page.locator('.recharts-legend-wrapper li').filter({ hasText: /^\s*Kohorte/ });
}

/** From a case of the loaded "Testkohorte": back to its case list and open the next row (another case of it). */
async function openAnotherCaseOfTestkohorte(page: Page): Promise<void> {
  const firstCase = new URL(page.url()).pathname;
  await page.goBack();
  await page.waitForURL((url) => url.pathname === '/cohort');
  const rows = page.locator('tbody tr');
  if ((await rows.count()) === 0) await page.getByRole('button', { name: 'Detailansicht', exact: true }).click();
  await rows.nth(1).click();
  await page.waitForURL((url) => url.pathname.startsWith('/case/') && url.pathname !== firstCase);
  await expect(page.getByTestId('visus-crt-chart')).toBeVisible();
}

async function setYAbsolute(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Diagramm-Anzeige', exact: true }).click();
  const settings = page.getByRole('complementary', { name: 'Einstellungen', exact: true });
  await settings.getByRole('radio', { name: /^Absolut/ }).check();
  await expect(settings.getByRole('radio', { name: /^Absolut/ })).toBeChecked();
  await page.keyboard.press('Escape');
}

async function openMetric(page: Page, metric: 'visus' | 'crt'): Promise<void> {
  await page.getByTestId(`metric-tab-${metric}`).click();
  await expect(page.getByTestId(`metric-tab-${metric}`)).toHaveAttribute('aria-selected', 'true');
}

function axisLabel(scope: Locator, text: string): Locator {
  return scope.locator('.recharts-label').filter({ hasText: new RegExp(`^${text.replace(/[()]/g, '\\$&')}$`) });
}

/** One tooltip box: exactly one heading line = the x-axis value (`heading`), every row "<Bezeichnung>: <Wert>". */
async function expectTooltipFormat(page: Page, heading: RegExp): Promise<Locator> {
  const tip = page.getByTestId('chart-tooltip').filter({ visible: true });
  await expect(tip).toHaveCount(1);
  await expect(tip.locator('[data-tooltip-heading]')).toHaveCount(1);
  await expect(tip.locator('[data-tooltip-heading]')).toHaveText(heading);
  const rows = tip.locator('[data-tooltip-row]');
  expect(await rows.count()).toBeGreaterThan(0);
  for (const row of await rows.all()) {
    await expect(row).toHaveText(/^[^:]+: \S.*$/);
  }
  return tip;
}

async function hoverPlotCentre(chart: Locator): Promise<void> {
  const page = chart.page();
  const grid = chart.locator('.recharts-cartesian-grid').first();
  await expect(grid).toBeVisible();
  await waitForStableRects(chart.locator('.recharts-cartesian-grid, .recharts-line-curve, .recharts-area-area'));
  await expect(async () => {
    const box = (await grid.boundingBox())!;
    await page.mouse.move(0, 0);
    await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.5);
    await page.mouse.move(box.x + box.width * 0.35, box.y + box.height * 0.5);
    await expect(page.getByTestId('chart-tooltip').filter({ visible: true }).first()).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 10_000 });
}

// --- Round-1 findings (Z0-R1-F1, F2, F4, F5, F7, F8, F9, F10; PLAN Q55–Q58) -------------------------------------------
// Readings:
// - "the theme 'Dunkel'" = the dark theme; the default theme follows the system, so the test emulates a dark system
//   colour scheme (`html.dark`).
// - "clearly readable" / "visible" (text) = WCAG 2.1 contrast ≥ 4.5:1 of the text colour against the first opaque
//   background behind it (computed colours, converted to sRGB by a canvas); "the panel background is dark" = relative
//   luminance of the panel background < 0.2. "clearly visible" (a line) = contrast ≥ 3:1 (WCAG 1.4.11) against the card.
// - Colours of chart marks are compared after conversion to sRGB (hex attributes and computed rgb() strings alike).

const allCases = extractPatientCases(localBundles() as unknown as Parameters<typeof extractPatientCases>[0]);

async function switchToDarkTheme(page: Page): Promise<void> {
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveClass(/\bdark\b/);
}

/** sRGB "r,g,b" of any CSS colour (hex, rgb(), oklch()). */
async function srgb(page: Page, colour: string): Promise<string> {
  return page.evaluate((c) => {
    const cv = document.createElement('canvas');
    cv.width = 1;
    cv.height = 1;
    const ctx = cv.getContext('2d', { willReadFrequently: true })!;
    ctx.fillStyle = '#000';
    ctx.fillStyle = c;
    ctx.fillRect(0, 0, 1, 1);
    return [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)].join(',');
  }, colour);
}

/**
 * Contrast of an element's colour (`color` for text, or the given CSS colour, e.g. a line stroke) against the first
 * opaque background behind it, and that background's relative luminance.
 */
async function contrastOf(el: Locator, colour?: string): Promise<{ ratio: number; bgLuminance: number }> {
  return el.evaluate((node, given) => {
    const cv = document.createElement('canvas');
    cv.width = 1;
    cv.height = 1;
    const ctx = cv.getContext('2d', { willReadFrequently: true })!;
    const rgba = (c: string): number[] => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = 'rgba(0,0,0,0)';
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      return [d[0], d[1], d[2], d[3] / 255];
    };
    const lum = ([r, g, b]: number[]) => {
      const f = (v: number) => {
        const x = v / 255;
        return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    let bg = [255, 255, 255, 1];
    for (let n: Element | null = node as Element; n; n = n.parentElement) {
      const c = rgba(getComputedStyle(n).backgroundColor);
      if (c[3] >= 0.9) { bg = c; break; }
    }
    const fg = rgba(given ?? getComputedStyle(node as Element).color);
    const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
    return { ratio: (a + 0.05) / (b + 0.05), bgLuminance: lum(bg) };
  }, colour);
}

async function expectReadableText(el: Locator, what: string): Promise<void> {
  await expect(el).toBeVisible();
  const { ratio } = await contrastOf(el);
  expect(ratio, `${what}: contrast ${ratio.toFixed(2)}:1 ≥ 4.5:1`).toBeGreaterThanOrEqual(4.5);
}

/** Dark panel background, readable heading, hint and every option label. */
async function expectReadablePanel(d: Locator, where: string): Promise<void> {
  const { bgLuminance } = await contrastOf(d);
  expect(bgLuminance, `${where}: dark panel background (luminance ${bgLuminance.toFixed(2)})`).toBeLessThan(0.2);
  await expectReadableText(d.getByRole('heading').first(), `${where}: panel heading`);
  await expectReadableText(d.getByTestId('compare-hint'), `${where}: hint`);
  const labels = optionLabels(d);
  expect(await labels.count()).toBeGreaterThan(0);
  for (const l of await labels.all()) await expectReadableText(l, `${where}: option "${await l.innerText()}"`);
}

test.beforeEach(async ({ page, request, loginAs }) => {
  await seedCohorts(request);
  await loginAs('klinikleitung');
  await openCohortAnalysis(page, 'Testkohorte');
});

test('[Z0-P23] Vergleich im Tab Aggregiert starten', async ({ page }) => {
  await openTab(page, 'Verläufe');
  await expect(compareButton(page)).toBeVisible();
  const onTrajectories = (await compareButton(page).boundingBox())!;
  await openTab(page, 'Aggregiert');
  await expect(compareButton(page)).toBeVisible();
  const onAggregate = (await compareButton(page).boundingBox())!;
  expect(Math.abs(onAggregate.x - onTrajectories.x), 'same x position').toBeLessThanOrEqual(2);
  expect(Math.abs(onAggregate.y - onTrajectories.y), 'same y position').toBeLessThanOrEqual(2);

  const d = await openCompareDrawer(page);
  await expect(d).toBeVisible();
  const primary = optionRow(d, 'Testkohorte');
  await expect(primary).toHaveCount(1);
  await expect(primary).toContainText('Basis-Kohorte (fest)');
  await expect(primary.getByRole('checkbox')).toBeChecked();
  await expect(primary.getByRole('checkbox')).toBeDisabled();
});

test('[Z0-P23] Aggregierte Abbildungen zeigen den Vergleich', async ({ page }) => {
  await openTab(page, 'Aggregiert');
  const d = await openCompareDrawer(page);
  const counts: Record<string, string> = {};
  for (const name of ['Testkohorte', 'Vergleichskohorte']) {
    const label = await optionRow(d, name).locator('[data-compare-option-label]').innerText();
    counts[name] = /\(N=(\d+) Patient:innen\)/.exec(label)![1];
  }
  await page.keyboard.press('Escape');
  await compareWith(page, 'Vergleichskohorte');

  const panel = aggregatePanel(page);
  for (const name of ['Testkohorte', 'Vergleichskohorte']) {
    await expect(legendEntry(panel, name)).toHaveText(`${name} (N=${counts[name]} Patient:innen)`);
  }
  const diagnosis = panel.getByTestId('compare-diagnosis');
  await expect(diagnosis.locator('[data-cohort-series]')).toHaveCount(2);
  const ageVisus = panel.getByTestId('compare-age-visus');
  await expect(ageVisus.locator('.recharts-scatter')).toHaveCount(2);
  await expect(ageVisus.locator('.recharts-legend-item-text')).toHaveText(['Testkohorte', 'Vergleichskohorte']);
});

test('[Z0-P23] Vergleich zurücksetzen im Tab Aggregiert', async ({ page }) => {
  await openTab(page, 'Aggregiert');
  await compareWith(page, 'Vergleichskohorte');
  const panel = aggregatePanel(page);
  await expect(legendEntry(panel, 'Vergleichskohorte')).toBeVisible();

  const d = await openCompareDrawer(page);
  await d.getByRole('button', { name: 'Einzelne Kohorte anzeigen', exact: true }).click();
  await expect(legendEntry(panel, 'Vergleichskohorte')).toHaveCount(0);
  await expect(panel.locator('[data-cohort-series]')).toHaveCount(0);
  await expect(panel.getByTestId('compare-age-visus')).toHaveCount(0);
  await expect(page.getByTestId('analysis-active-cohort')).toHaveText('Aktive Kohorte: Testkohorte');
  // The single-cohort charts are back and draw one series (the active cohort).
  await expect(panel.getByTestId('age-visus-chart').locator('.recharts-scatter')).toHaveCount(1);
  await expect(panel.getByTestId('visus-trend-chart').locator('.recharts-line')).toHaveCount(1);
});

test('[Z0-P23] Vergleichsauswahl gilt für beide Tabs', async ({ page }) => {
  await openTab(page, 'Aggregiert');
  await compareWith(page, 'Vergleichskohorte');
  await openTab(page, 'Verläufe');
  await expect(trajectoriesPanel(page).getByTestId('outcomes-subtitle')).toHaveText(/^2 Kohorten verglichen/);
  await openTab(page, 'Aggregiert');
  await expect(legendEntry(aggregatePanel(page), 'Vergleichskohorte')).toBeVisible();
});

test('[Z0-P23] Gleiche Kohortenfarben in Aggregiert und Verläufe', async ({ page }) => {
  await openTab(page, 'Aggregiert');
  await compareWith(page, 'Vergleichskohorte');
  const aggregate = {
    Testkohorte: await legendSwatchColour(aggregatePanel(page), 'Testkohorte'),
    Vergleichskohorte: await legendSwatchColour(aggregatePanel(page), 'Vergleichskohorte'),
  };
  expect(aggregate.Testkohorte).not.toBe(aggregate.Vergleichskohorte);
  await openTab(page, 'Verläufe');
  await openMetric(page, 'visus');
  expect(await legendSwatchColour(trajectoriesPanel(page), 'Testkohorte')).toBe(aggregate.Testkohorte);
  expect(await legendSwatchColour(trajectoriesPanel(page), 'Vergleichskohorte')).toBe(aggregate.Vergleichskohorte);
});

test('[Z0-P23] Gleiche Achsenbeschriftung in Verläufe und Einzelfallansicht', async ({ page }) => {
  await openTab(page, 'Verläufe');
  await openMetric(page, 'visus');
  await setYAbsolute(page);
  const od = trajectoriesPanel(page).getByTestId('outcomes-panel-od');
  await expect(axisLabel(od, 'Visus (logMAR)')).toHaveCount(1);
  await openMetric(page, 'crt');
  await expect(axisLabel(trajectoriesPanel(page).getByTestId('outcomes-panel-od'), 'Netzhautdicke (µm)')).toHaveCount(1);

  await openCaseOfTestkohorte(page);
  const chart = page.getByTestId('visus-crt-chart');
  await expect(axisLabel(chart, 'Visus (logMAR)')).toHaveCount(1);
  await expect(axisLabel(chart, 'Netzhautdicke (µm)')).toHaveCount(1);
});

test('[Z0-P23] Gleiche Bezeichnung des Kohorten-Medians in Verläufe und Einzelfallansicht', async ({ page }) => {
  await openTab(page, 'Verläufe');
  await openMetric(page, 'crt');
  await expect(legendEntry(trajectoriesPanel(page), 'Kohorten-Median CRT').first()).toBeVisible();
  await expect(legendEntry(trajectoriesPanel(page), 'Kohorten-Median CRT').first()).toHaveText('Kohorten-Median CRT');

  await openCaseOfTestkohorte(page);
  // Amended (Z0-R2-F1, Q63): "with 'Testkohorte' ticked in 'Kohorten vergleichen'".
  await tickCaseCohort(page, 'Testkohorte');
  const chart = page.getByTestId('visus-crt-chart');
  await expect(chart.getByText('Kohorten-Median CRT', { exact: true })).toBeVisible();
});

test('[Z0-P23] Gleiches Mouseover-Format in Aggregiert, Verläufe und Einzelfallansicht', async ({ page }) => {
  await openTab(page, 'Aggregiert');
  const ageVisus = aggregatePanel(page).getByTestId('age-visus-chart');
  const point = ageVisus.locator('.recharts-scatter-symbol').first();
  await expect(point).toBeVisible();
  await hoverUntilTooltip(page, point, ageVisus.locator('.recharts-scatter-symbol'));
  // x axis = age.
  await expectTooltipFormat(page, /^Alter: \d+ J\.$/);

  await openTab(page, 'Verläufe');
  await openMetric(page, 'visus');
  await hoverPlotCentre(trajectoriesPanel(page).getByTestId('outcomes-panel-od'));
  // x axis = days; the hovered point is a median point (its row names the cohort median).
  // Heading "<x-axis label>: <x>" since Z0-P08 (Q33 b, NF 2026-11-20; was /^Tag -?\d+$/).
  const verlaeufeTip = await expectTooltipFormat(page, /^Tage seit Baseline: -?\d+$/);
  await expect(verlaeufeTip.locator('[data-tooltip-row]').filter({ hasText: /^Kohorten-Median Visus: / })).toHaveCount(1);

  await openCaseOfTestkohorte(page);
  // A visus point = a dot of the measured Visus curve (case-view Visus colour).
  const visusPoints = page.getByTestId('visus-crt-chart').locator('circle[r="4"][fill="#10b981"]');
  const visusPoint = visusPoints.first();
  await expect(visusPoint).toBeVisible();
  await hoverUntilTooltip(page, visusPoint, visusPoints);
  // x axis = calendar date (the cohort reference is off).
  await expectTooltipFormat(page, /^\d{1,2}\.\d{1,2}\.\d{4}$/);
});

test('[Z0-P23] Gleiche Kohortenauswahl in Aggregiert, Verläufe und Einzelfallansicht', async ({ page }) => {
  const lists: string[][] = [];
  for (const tab of ['Aggregiert', 'Verläufe'] as const) {
    await openTab(page, tab);
    const d = await openCompareDrawer(page);
    const labels = (await optionLabels(d).allInnerTexts()).map((s) => s.trim());
    lists.push(labels);
    await page.keyboard.press('Escape');
  }
  await openCaseOfTestkohorte(page);
  await compareButton(page).click();
  const caseDrawer = caseCompareDrawer(page);
  await expect(caseDrawer.getByRole('checkbox').first()).toBeVisible();
  lists.push((await optionLabels(caseDrawer).allInnerTexts()).map((s) => s.trim()));

  for (const labels of lists) {
    expect(labels.length).toBeGreaterThan(0);
    expect(labels[0]).toMatch(/^Alle Patienten \(N=\d+ Patient:innen\)$/);
    for (const l of labels) expect(l).toMatch(OPTION_FORMAT);
  }
  const names = (labels: string[]) => labels.map((l) => l.replace(/ \(N=\d+ Patient:innen\)$/, ''));
  const [aggregate, trajectories, caseView] = lists.map(names);
  expect(trajectories).toEqual(aggregate);
  // The case view lists a subset (cohorts containing the case); its order must follow the same sort.
  const positions = caseView.map((n) => aggregate.indexOf(n));
  expect(positions.every((p) => p >= 0), `case-view options ${caseView.join(', ')} appear on Aggregiert`).toBe(true);
  expect([...positions].sort((a, b) => a - b)).toEqual(positions);
});

test('[Z0-P23] Einzelfallansicht nutzt dieselbe Auswahl mit genau einer Vergleichskohorte', async ({ page }) => {
  await openTab(page, 'Verläufe');
  const trajectoriesDrawer = await openCompareDrawer(page);
  const drawerClass = await trajectoriesDrawer.getAttribute('class');
  await page.keyboard.press('Escape');

  await openCaseOfTestkohorte(page);
  // Amended (Z0-R2-F1, Q61 a, Q62 a, Q63): no header checkbox, no reference when the case opens.
  await expect(page.getByRole('checkbox', { name: 'Kohorten-Referenz anzeigen', exact: true })).toHaveCount(0);
  await expect(cohortLegendEntries(page)).toHaveCount(0);

  await compareButton(page).click();
  const d = caseCompareDrawer(page);
  await expect(d).toBeVisible();
  await expect(d.getByRole('heading', { name: 'Vergleichskohorte wählen', exact: true })).toBeVisible();
  expect(await d.getAttribute('class'), 'same panel look as on Verläufe').toBe(drawerClass);
  await expect(d.getByRole('radio')).toHaveCount(0);
  const boxes = d.getByRole('checkbox');
  expect(await boxes.count()).toBeGreaterThanOrEqual(2);
  const checked = d.locator('input[type="checkbox"]:checked');
  await expect(checked).toHaveCount(0);

  // Only cohorts that contain this case, plus "Alle Patienten" (first).
  await expect(optionLabels(d).first()).toHaveText(/^Alle Patienten \(N=\d+ Patient:innen\)$/);
  await expect(optionRow(d, 'Testkohorte')).toHaveCount(1);
  await expect(optionRow(d, 'Vergleichskohorte')).toHaveCount(0);

  // At most one comparison cohort at a time: ticking another replaces the ticked one.
  const testBox = optionRow(d, 'Testkohorte').getByRole('checkbox');
  const all = optionRow(d, 'Alle Patienten').getByRole('checkbox');
  await all.click();
  await expect(all).toBeChecked();
  await expect(checked).toHaveCount(1);
  await testBox.click();
  await expect(testBox).toBeChecked();
  await expect(all).not.toBeChecked();
  await expect(checked).toHaveCount(1);
  await page.keyboard.press('Escape');

  const chart = page.getByTestId('visus-crt-chart');
  await expect(chart.locator('.recharts-legend-wrapper li').filter({ hasText: /^\s*Kohorten-Median Visus\s*$/ })).toHaveCount(1);

  // Another case of "Testkohorte": "Testkohorte" stays ticked and its reference is shown (Q62 a).
  await openAnotherCaseOfTestkohorte(page);
  await expect(
    page.getByTestId('visus-crt-chart').locator('.recharts-legend-wrapper li').filter({ hasText: /^\s*Kohorten-Median Visus\s*$/ }),
  ).toHaveCount(1);
  await compareButton(page).click();
  const d2 = caseCompareDrawer(page);
  const testBox2 = optionRow(d2, 'Testkohorte').getByRole('checkbox');
  await expect(testBox2).toBeChecked();
  await expect(d2.locator('input[type="checkbox"]:checked')).toHaveCount(1);

  // Unticking removes the reference from every chart of the case.
  await testBox2.click();
  await expect(testBox2).not.toBeChecked();
  await expect(d2.locator('input[type="checkbox"]:checked')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(cohortLegendEntries(page)).toHaveCount(0);
});

test('[Z0-P23] Einheitliches Erscheinungsbild der Kohortenauswahl @visual', async ({ page }) => {
  // DOM proxy for the browser pass (amended per Z0-R1-F1, Q55 a, Q56 b, Q57 a): same panel element, checkbox style,
  // one swatch per option, the hint per view; with the theme "Dunkel" a dark panel with readable option labels.
  type Look = { cls: string | null; inputCls: string | null; radios: number; swatches: number; options: number; hint: string };
  const collect = async (d: Locator): Promise<Look> => {
    await expect(d.getByRole('checkbox').first()).toBeVisible();
    return {
      cls: await d.getAttribute('class'),
      inputCls: await d.getByRole('checkbox').first().getAttribute('class'),
      radios: await d.getByRole('radio').count(),
      swatches: await d.locator('[data-compare-swatch]').count(),
      options: await optionLabels(d).count(),
      hint: (await d.getByTestId('compare-hint').innerText()).trim(),
    };
  };
  const pass = async (dark: boolean): Promise<Look[]> => {
    const looks: Look[] = [];
    if (dark) await switchToDarkTheme(page);
    await openCohortAnalysis(page, 'Testkohorte');
    for (const tab of ['Aggregiert', 'Verläufe'] as const) {
      await openTab(page, tab);
      const d = await openCompareDrawer(page);
      looks.push(await collect(d));
      if (dark) await expectReadablePanel(d, tab);
      await page.keyboard.press('Escape');
    }
    await openCaseOfTestkohorte(page);
    await compareButton(page).click();
    const d = caseCompareDrawer(page);
    looks.push(await collect(d));
    if (dark) await expectReadablePanel(d, 'Einzelfallansicht');
    await page.keyboard.press('Escape');
    return looks;
  };

  const looks = await pass(false);
  for (const l of looks) {
    expect(l.cls).toBe(looks[0].cls);
    expect(l.inputCls).toBe(looks[0].inputCls);
    expect(l.radios, 'checkboxes, no radio buttons').toBe(0);
    expect(l.swatches, 'one colour swatch per option').toBe(l.options);
  }
  expect(looks.map((l) => l.hint)).toEqual([
    'Bis zu 4 Kohorten auswählen',
    'Bis zu 4 Kohorten auswählen',
    'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)',
  ]);
  await pass(true);
});

test('[Z0-P23] Verläufe bleiben bei großen Kohorten bedienbar', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation').getByRole('link', { name: 'Analyse', exact: true }).click();
  await page.waitForURL((url) => url.pathname === '/analysis' && url.search === '');
  await expect(page.getByTestId('analysis-active-cohort')).toHaveText('Aktive Kohorte: Alle Patienten');
  await openTab(page, 'Verläufe');
  await openMetric(page, 'visus');
  await page.getByRole('button', { name: 'Diagramm-Anzeige', exact: true }).click();
  const settings = page.getByRole('complementary', { name: 'Einstellungen', exact: true });
  const perPatient = settings.getByRole('checkbox', { name: 'Individuelle Kurven', exact: true });
  if (!(await perPatient.isChecked())) await perPatient.check();
  const iqr = settings.getByRole('checkbox', { name: 'Streuband (IQR)', exact: true });
  if (!(await iqr.isChecked())) await iqr.check();
  const panels = trajectoriesPanel(page).locator('[data-testid^="outcomes-panel-"][role="img"]');
  await expect(panels).toHaveCount(3, { timeout: 30_000 });
  await expect(panels.first().locator('[data-perpatient-layer] path').first()).toBeAttached({ timeout: 30_000 });
  await expect(panels.first().locator('.recharts-area').first()).toBeAttached({ timeout: 30_000 });

  /** Click the checkbox in the page and measure until the IQR band presence matches `present` and a frame is painted. */
  const measure = (present: boolean) =>
    page.evaluate(async (want) => {
      const box = [...document.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')]
        .find((el) => el.getAttribute('aria-label') === 'Streuband (IQR)')!;
      const done = () => {
        const ps = [...document.querySelectorAll('[data-testid^="outcomes-panel-"][role="img"]')];
        return ps.length === 3 && ps.every((p) => (p.querySelector('.recharts-area') !== null) === want);
      };
      const t0 = performance.now();
      box.click();
      await new Promise<void>((resolve) => {
        const tick = () => (done() ? resolve() : requestAnimationFrame(tick));
        requestAnimationFrame(tick);
      });
      await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      return performance.now() - t0;
    }, present);

  const off = await measure(false);
  console.log(`[Z0-P23] IQR off: ${off.toFixed(0)} ms`);
  expect(off).toBeLessThanOrEqual(2000);
  const on = await measure(true);
  console.log(`[Z0-P23] IQR on: ${on.toFixed(0)} ms`);
  expect(on).toBeLessThanOrEqual(2000);
});

test('[Z0-P23] Einheitliches Erscheinungsbild der Diagramme @visual', async ({ page }) => {
  // DOM proxy for the browser pass: card frame, title, grid, axis font and quantity colours.
  type Look = { card: string; title: string; grid: string; tick: string };
  const look = async (card: Locator): Promise<Look> => {
    await expect(card.locator('.recharts-cartesian-grid').first()).toBeVisible();
    return {
      card: await card.evaluate((el) => {
        const s = getComputedStyle(el);
        return [s.borderTopWidth, s.borderTopColor, s.borderRadius, s.paddingTop, s.backgroundColor].join('|');
      }),
      title: await card.locator('h3').first().evaluate((el) => {
        const s = getComputedStyle(el);
        return [s.fontSize, s.fontWeight, s.color].join('|');
      }),
      grid: (await card.locator('.recharts-cartesian-grid line').first().getAttribute('stroke')) ?? '',
      tick: await card.locator('.recharts-cartesian-axis-tick-value').first().evaluate((el) => getComputedStyle(el).fontSize),
    };
  };
  const strokeOf = async (scope: Locator, selector: string) =>
    (await scope.locator(selector).first().getAttribute('stroke'))?.toLowerCase();

  await openTab(page, 'Aggregiert');
  const aggregate = await look(aggregatePanel(page).getByTestId('visus-trend-chart'));
  const aggregateVisus = await strokeOf(aggregatePanel(page).getByTestId('visus-trend-chart'), '.recharts-line-curve');
  const aggregateCrt = (await aggregatePanel(page).getByTestId('crt-distribution-chart')
    .locator('.recharts-bar-rectangle path').first().getAttribute('fill'))?.toLowerCase();

  await openTab(page, 'Verläufe');
  await openMetric(page, 'visus');
  const od = trajectoriesPanel(page).getByTestId('outcomes-panel-od');
  const trajectories = await look(od);
  const trajectoriesVisus = await strokeOf(od, '.series-median .recharts-line-curve');
  await openMetric(page, 'crt');
  const trajectoriesCrt = await strokeOf(
    trajectoriesPanel(page).getByTestId('outcomes-panel-od'), '.series-median .recharts-line-curve',
  );

  await openCaseOfTestkohorte(page);
  const chart = page.getByTestId('visus-crt-chart');
  const caseView = await look(chart);
  const caseVisus = await strokeOf(chart, '.series-visus .recharts-line-curve');
  const caseCrt = await strokeOf(chart, '.series-crt .recharts-line-curve');

  expect(trajectories).toEqual(aggregate);
  expect(caseView).toEqual(aggregate);
  expect(caseVisus).toBeTruthy();
  expect(trajectoriesVisus).toBe(caseVisus);
  expect(aggregateVisus).toBe(caseVisus);
  expect(caseCrt).toBeTruthy();
  expect(trajectoriesCrt).toBe(caseCrt);
  expect(aggregateCrt).toBe(caseCrt);
});

// --- Scenarios added by NF on 2026-11-23 (Q41, Q42; release pre-check deviations D1–D4) ---------------------------
// Readings:
// - Tick labels are the rendered Recharts axis tick texts (Recharts 3 renders them in the label layer `.recharts-xAxis-tick-labels` / `.recharts-yAxis-tick-labels`,
//   `.recharts-cartesian-axis-tick-value`) of every Verläufe chart card (`[data-testid^="outcomes-panel-"][role="img"]`).
//   German labels are parsed with the decimal comma; a label that is not a plain number (e.g. "990.3865546218487" in the
//   German UI) does not parse and fails.
// - "a multiple of 1, 2, 2.5 or 5 times a power of ten" = the ticks of one axis lie on one step s ∈ {1, 2, 2.5, 5}·10^n:
//   consecutive ticks differ by s and every tick is an integer multiple of s (D2 "98,59 / 51,41 / -48,59" fails).
// - "drawn outside the plot area" (@visual proxy): the plot area is the chart's own Recharts clip rectangle
//   (`clipPath[id^="recharts"][id$="-clip"] rect`). Every curve, point and band (per-patient layer, IQR areas, median
//   lines) has its geometry box, cut by the clip rectangles of its own or ancestor `clip-path`, inside the plot area.
// - "every decimal number in the tooltips and axis tick labels" = every token "<digits><. or ,><digits>" in the visible
//   tooltip rows and headings and the axis tick labels of the hovered chart. The case view's calendar x-axis ticks and
//   its date heading are dates, not decimal numbers, and are left out.

function chartPanels(page: Page): Locator {
  return trajectoriesPanel(page).locator('[data-testid^="outcomes-panel-"][role="img"]');
}

async function openSettings(page: Page): Promise<Locator> {
  await page.getByRole('button', { name: 'Diagramm-Anzeige', exact: true }).click();
  return page.getByRole('complementary', { name: 'Einstellungen', exact: true });
}

/** Parse a German tick label ("-48,59", "0", "120"); NaN if it is not a plain number with a decimal comma. */
function parseGerman(label: string): number {
  const s = label.trim().replace('−', '-');
  if (!/^-?\d+(,\d+)?$/.test(s)) return Number.NaN;
  return Number(s.replace(',', '.'));
}

function decimalPlaces(label: string): number {
  const m = /,(\d+)$/.exec(label.trim());
  return m ? m[1].length : 0;
}

function isNiceStep(step: number): boolean {
  const exp = Math.floor(Math.log10(step));
  const mant = step / 10 ** exp;
  return [1, 2, 2.5, 5, 10].some((m) => Math.abs(mant - m) < 1e-6);
}

async function tickLabels(card: Locator, axis: 'x' | 'y'): Promise<string[]> {
  const ticks = card.locator(`.recharts-${axis}Axis-tick-labels .recharts-cartesian-axis-tick-value`);
  await expect(ticks.first()).toBeVisible();
  return (await ticks.allTextContents()).map((s) => s.trim()).filter((s) => s !== '');
}

async function expectRoundedTicks(page: Page, metric: string): Promise<void> {
  const panels = chartPanels(page);
  await expect(panels).toHaveCount(3, { timeout: 30_000 });
  for (const card of await panels.all()) {
    const id = await card.getAttribute('data-testid');
    const xs = await tickLabels(card, 'x');
    for (const l of xs) {
      expect(/^-?\d+$/.test(l.replace('−', '-')), `${metric} ${id}: x tick "${l}" is a whole number`).toBe(true);
    }
    const ys = await tickLabels(card, 'y');
    expect(ys.length, `${metric} ${id}: y ticks`).toBeGreaterThan(1);
    for (const l of ys) {
      expect(Number.isNaN(parseGerman(l)), `${metric} ${id}: y tick "${l}" is a number`).toBe(false);
      expect(decimalPlaces(l), `${metric} ${id}: y tick "${l}" has at most 2 decimal places`).toBeLessThanOrEqual(2);
    }
    const vals = ys.map(parseGerman).sort((a, b) => a - b);
    const step = vals[1] - vals[0];
    expect(isNiceStep(step), `${metric} ${id}: y step ${step} (${ys.join(' / ')}) is 1, 2, 2.5 or 5 × 10^n`).toBe(true);
    for (let i = 1; i < vals.length; i++) {
      expect(Math.abs(vals[i] - vals[i - 1] - step), `${metric} ${id}: equal y steps (${ys.join(' / ')})`).toBeLessThan(step * 1e-6);
    }
    for (const v of vals) {
      const k = v / step;
      expect(Math.abs(k - Math.round(k)), `${metric} ${id}: y tick ${v} is a multiple of ${step}`).toBeLessThan(1e-6);
    }
  }
}

test('[Z0-P23] Achsenbeschriftungen der Verläufe zeigen gerundete Werte', async ({ page }) => {
  await openTab(page, 'Verläufe');
  await openMetric(page, 'crt');
  const settings = await openSettings(page);
  const delta = settings.getByRole('radio', { name: 'Δ (µm zur Baseline)', exact: true });
  await delta.check();
  await expect(delta).toBeChecked();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('outcomes-panel-ydomain').first()).toHaveAttribute('data-ymetric', 'delta');
  await expectRoundedTicks(page, 'CRT');

  await openMetric(page, 'visus');
  await expect(page.getByTestId('outcomes-panel-ydomain').first()).toHaveAttribute('data-metric', 'visus');
  await expectRoundedTicks(page, 'Visus');
});

test('[Z0-P23] Kurven bleiben innerhalb der Diagrammfläche @visual', async ({ page }) => {
  await openTab(page, 'Verläufe');
  await openMetric(page, 'crt');
  const settings = await openSettings(page);
  const perPatient = settings.getByRole('checkbox', { name: 'Individuelle Kurven', exact: true });
  if (!(await perPatient.isChecked())) await perPatient.check();
  await expect(perPatient).toBeChecked();
  await page.keyboard.press('Escape');
  const panels = chartPanels(page);
  await expect(panels).toHaveCount(3, { timeout: 30_000 });
  await expect(panels.first().locator('[data-perpatient-layer] path').first()).toBeAttached({ timeout: 30_000 });

  for (const card of await panels.all()) {
    const id = await card.getAttribute('data-testid');
    const outside = await card.evaluate((root) => {
      type Box = { x0: number; y0: number; x1: number; y1: number };
      const rectBox = (r: Element): Box => {
        const n = (a: string) => Number(r.getAttribute(a));
        return { x0: n('x'), y0: n('y'), x1: n('x') + n('width'), y1: n('y') + n('height') };
      };
      const plotRect = root.querySelector('svg.recharts-surface clipPath[id^="recharts"][id$="-clip"] rect');
      if (!plotRect) return ['no plot-area clip rectangle'];
      const plot = rectBox(plotRect);
      const svg = plotRect.ownerSVGElement!;
      const items = svg.querySelectorAll<SVGGraphicsElement>(
        '[data-perpatient-layer] path, [data-perpatient-layer] circle, .recharts-area path, .recharts-line path',
      );
      const bad: string[] = [];
      for (const el of items) {
        const b = el.getBBox();
        if (b.width === 0 && b.height === 0) continue;
        let box: Box = { x0: b.x, y0: b.y, x1: b.x + b.width, y1: b.y + b.height };
        for (let a: Element | null = el; a && a !== svg; a = a.parentElement) {
          const cp = a.getAttribute('clip-path') ?? (a as SVGElement).style?.clipPath ?? '';
          const m = /url\(["']?#([^"')]+)["']?\)/.exec(cp);
          const r = m ? svg.querySelector(`clipPath[id="${m[1]}"] rect`) : null;
          if (!r) continue;
          const c = rectBox(r);
          box = { x0: Math.max(box.x0, c.x0), y0: Math.max(box.y0, c.y0), x1: Math.min(box.x1, c.x1), y1: Math.min(box.y1, c.y1) };
        }
        if (box.x1 <= box.x0 || box.y1 <= box.y0) continue;
        const tol = 1;
        if (box.x0 < plot.x0 - tol || box.y0 < plot.y0 - tol || box.x1 > plot.x1 + tol || box.y1 > plot.y1 + tol) {
          bad.push(`${el.tagName}.${el.getAttribute('class') ?? ''} [${box.x0.toFixed(0)},${box.y0.toFixed(0)}–${box.x1.toFixed(0)},${box.y1.toFixed(0)}]`);
        }
      }
      return bad.length ? [`plot [${plot.x0},${plot.y0}–${plot.x1},${plot.y1}]`, ...bad.slice(0, 5), `(${bad.length} elements)`] : [];
    });
    expect(outside, `${id}: curves, points and bands outside the plot area`).toEqual([]);
  }
});

/** Texts of the visible tooltip (heading unless `skipHeading`, rows) and the chart's axis tick labels. */
async function numberTexts(page: Page, chart: Locator, opts: { skipHeading?: boolean; skipXTicks?: boolean } = {}): Promise<string[]> {
  const tip = page.getByTestId('chart-tooltip').filter({ visible: true });
  await expect(tip).toHaveCount(1);
  const texts = await tip.locator('[data-tooltip-row]').allInnerTexts();
  if (!opts.skipHeading) texts.push(...(await tip.locator('[data-tooltip-heading]').allInnerTexts()));
  const axes = opts.skipXTicks ? ['.recharts-yAxis-tick-labels'] : ['.recharts-xAxis-tick-labels', '.recharts-yAxis-tick-labels'];
  for (const axis of axes) {
    texts.push(...(await chart.locator(`${axis} .recharts-cartesian-axis-tick-value`).allTextContents()));
  }
  return texts;
}

function expectDecimalSeparator(texts: string[], sep: ',' | '.', where: string): void {
  const decimals = texts.flatMap((s) => s.match(/\d+[.,]\d+/g) ?? []);
  expect(decimals.length, `${where}: decimal numbers found in ${JSON.stringify(texts)}`).toBeGreaterThan(0);
  for (const d of decimals) {
    expect(d.includes(sep), `${where}: "${d}" uses the decimal ${sep === ',' ? 'comma' : 'point'}`).toBe(true);
  }
}

async function switchLanguage(page: Page, to: 'English' | 'Deutsch'): Promise<void> {
  await page.mouse.move(0, 0);
  await page.getByRole('button', { name: to, exact: true }).click();
  await expect(page.getByRole('button', { name: to === 'English' ? 'Deutsch' : 'English', exact: true })).toBeVisible();
}

test('[Z0-P23] Einheitliches Zahlenformat in Aggregiert, Verläufe und Einzelfallansicht', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'English', exact: true })).toBeVisible(); // UI language Deutsch

  const hoverAgeVisus = async () => {
    const chart = aggregatePanel(page).getByTestId('age-visus-chart');
    const symbols = chart.locator('.recharts-scatter-symbol');
    const point = symbols.first();
    await expect(point).toBeVisible();
    await hoverUntilTooltip(page, point, symbols); // after the mark animation (re-runs after a language switch)
    return chart;
  };
  await openTab(page, 'Aggregiert');
  let chart = await hoverAgeVisus();
  expectDecimalSeparator(await numberTexts(page, chart), ',', 'Aggregiert (Deutsch)');
  await switchLanguage(page, 'English');
  chart = await hoverAgeVisus();
  expectDecimalSeparator(await numberTexts(page, chart), '.', 'Aggregiert (English)');
  await switchLanguage(page, 'Deutsch');

  await openTab(page, 'Verläufe');
  await openMetric(page, 'visus');
  const od = trajectoriesPanel(page).getByTestId('outcomes-panel-od');
  await page.mouse.move(0, 0);
  await hoverPlotCentre(od);
  expectDecimalSeparator(await numberTexts(page, od), ',', 'Verläufe (Deutsch)');
  await switchLanguage(page, 'English');
  await hoverPlotCentre(od);
  expectDecimalSeparator(await numberTexts(page, od), '.', 'Verläufe (English)');
  await switchLanguage(page, 'Deutsch');

  await openCaseOfTestkohorte(page);
  const caseChart = page.getByTestId('visus-crt-chart');
  const hoverVisusPoint = async () => {
    const p = caseChart.locator('circle[r="4"][fill="#10b981"]').first();
    await expect(p).toBeVisible();
    await hoverUntilTooltip(page, p, caseChart.locator('circle[r="4"][fill="#10b981"]'));
  };
  await hoverVisusPoint();
  expectDecimalSeparator(
    await numberTexts(page, caseChart, { skipHeading: true, skipXTicks: true }), ',', 'Einzelfallansicht (Deutsch)',
  );
  await switchLanguage(page, 'English');
  await hoverVisusPoint();
  expectDecimalSeparator(
    await numberTexts(page, caseChart, { skipHeading: true, skipXTicks: true }), '.', 'Einzelfallansicht (English)',
  );
  await switchLanguage(page, 'Deutsch');
});

// Q46 (NF, 2026-11-23): the unsaved filtered cohort is the fixed base cohort of the comparison, named as in the header.
// "the cohort named after 'Aktive Kohorte: ' in the header" = the header's cohort name span; its drawer option reads
// "<that name> (N=<n> Patient:innen)" and carries the badge "Basis-Kohorte (fest)".
function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function legendStartingWith(scope: Locator, name: string): Locator {
  return scope.locator('.legend .legendtext').filter({ hasText: new RegExp(`^${escapeRegExp(name)}(\\s|$)`) });
}

test('[Z0-P23] Gefilterte, nicht gespeicherte Kohorte lässt sich vergleichen', async ({ page }) => {
  await page.goto('/cohort');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();
  await filterGroup(page, 'Alter (Jahre)').getByPlaceholder('Min').fill('70');
  expect(await cohortCount(page)).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Kohorte analysieren', exact: true }).click();
  await page.waitForURL(/\/analysis\?/);
  await openTab(page, 'Aggregiert');

  // Independent reference for the filtered cohort's count: the header's "<n> Fälle in der aktuellen Kohorte"
  // (the drawer and legend count cases per cohort, Z0-P05).
  const caseLine = page.getByText(/^\d+ Fälle in der aktuellen Kohorte/);
  await expect(caseLine).toBeVisible();
  const headerCases = Number(/^(\d+)/.exec(await caseLine.innerText())![1]);
  expect(headerCases, 'the synthetic filtered cohort is not empty').toBeGreaterThan(0);

  const header = page.getByTestId('analysis-active-cohort');
  await expect(header).toHaveText(/^Aktive Kohorte: Gefilterte Kohorte/);
  const name = (await header.locator('span').first().innerText()).trim();
  expect(name.startsWith('Gefilterte Kohorte'), `header cohort name "${name}"`).toBe(true);

  const d = await openCompareDrawer(page);
  const filteredFormat = new RegExp(`^${escapeRegExp(name)} \\(N=\\d+ Patient:innen\\)$`);
  const filteredLabel = optionLabels(d).filter({ hasText: filteredFormat });
  await expect(filteredLabel).toHaveCount(1);
  // `has` takes a locator relative to the row (as in optionRow), not one rooted at the drawer.
  const filteredRow = d.locator('label').filter({
    has: page.locator('[data-compare-option-label]', { hasText: filteredFormat }),
  });
  await expect(filteredRow).toHaveCount(1);
  await expect(filteredRow).toContainText('Basis-Kohorte (fest)');
  await expect(filteredRow.getByRole('checkbox')).toBeChecked();
  await expect(filteredRow.getByRole('checkbox')).toBeDisabled();
  const all = optionRow(d, 'Alle Patienten').getByRole('checkbox');
  await expect(all).toBeChecked();
  const filteredText = await filteredLabel.innerText();
  expect(filteredText).toBe(`${name} (N=${headerCases} Patient:innen)`);
  const allText = await optionRow(d, 'Alle Patienten').locator('[data-compare-option-label]').innerText();
  const allCount = Number(/\(N=(\d+) Patient:innen\)$/.exec(allText)![1]);
  expect(allCount, '"Alle Patienten" contains the filtered cohort and more').toBeGreaterThan(headerCases);
  await page.keyboard.press('Escape');

  const panel = aggregatePanel(page);
  await expect(legendStartingWith(panel, name)).toHaveText(filteredText);
  await expect(legendStartingWith(panel, 'Alle Patienten')).toHaveText(allText);

  await openTab(page, 'Verläufe');
  const trajectories = trajectoriesPanel(page);
  await expect(legendStartingWith(trajectories, name).first()).toBeVisible();
  await expect(legendStartingWith(trajectories, 'Alle Patienten').first()).toBeVisible();
});

// Q48 a / Q49 a (NF, 2026-11-24): the filtered cohort comes directly after "Alle Patienten" in the drawer and in
// "Kohorte wählen" (DE and EN); switching the base to a saved cohort and back to the filtered cohort during a running
// comparison keeps the comparison with the filtered cohort as its base. "Alterskohorte" sorts before "Gefilterte
// Kohorte" by name, so a name order is visible.
const EXTRA_COHORT = 'Alterskohorte';

async function setExtraCohort(request: APIRequestContext, create: boolean): Promise<void> {
  const headers = bearer(await apiToken(request, 'klinikleitung'));
  const list = await request.get('/api/data/saved-searches', { headers });
  expect(list.status()).toBe(200);
  const { savedSearches } = (await list.json()) as { savedSearches: { id: string; name: string }[] };
  for (const s of savedSearches.filter((x) => x.name === EXTRA_COHORT)) {
    expect((await request.delete(`/api/data/saved-searches/${s.id}`, { headers })).status()).toBe(200);
  }
  if (create) {
    const created = await request.post('/api/data/saved-searches', {
      headers,
      data: { name: EXTRA_COHORT, filters: { ageRange: [50, null] } },
    });
    expect(created.status()).toBe(201);
  }
}

/** Positions of the given entries (matched by prefix) in a list of option texts; -1 if missing. */
function positions(texts: string[], prefixes: string[]): number[] {
  return prefixes.map((p) => texts.findIndex((x) => x === p || x.startsWith(`${p} `)));
}

test('[Z0-P23] Gefilterte Kohorte steht in beiden Auswahlen direkt nach Alle Patienten', async ({ page, request }) => {
  await setExtraCohort(request, true);
  try {
    await page.goto('/cohort');
    await page.getByRole('button', { name: 'Zurücksetzen' }).click();
    await filterGroup(page, 'Alter (Jahre)').getByPlaceholder('Min').fill('70');
    expect(await cohortCount(page)).toBeGreaterThan(0);
    await page.getByRole('button', { name: 'Kohorte analysieren', exact: true }).click();
    await page.waitForURL(/\/analysis\?/);
    await openTab(page, 'Aggregiert');

    const header = page.getByTestId('analysis-active-cohort');
    await expect(header).toHaveText(/^Aktive Kohorte: Gefilterte Kohorte/);
    const name = (await header.locator('span').first().innerText()).trim();
    expect(name.startsWith('Gefilterte Kohorte'), `header cohort name "${name}"`).toBe(true);
    // Independent reference for the filtered cohort's count (read before any comparison, as in the Q46 scenario).
    const caseLine = page.getByText(/^\d+ Fälle in der aktuellen Kohorte/);
    await expect(caseLine).toBeVisible();
    const headerCases = Number(/^(\d+)/.exec(await caseLine.innerText())![1]);
    const select = page.getByLabel('Kohorte wählen', { exact: true });
    const saved = [EXTRA_COHORT, 'Testkohorte', 'Vergleichskohorte'];

    const expectOrder = (texts: string[], all: string, filtered: string, where: string) => {
      const [iAll, iFiltered, ...iSaved] = positions(texts, [all, filtered, ...saved]);
      const msg = `${where}: ${JSON.stringify(texts)}`;
      expect(iAll, msg).toBe(0);
      expect(iFiltered, msg).toBe(1);
      for (const i of iSaved) expect(i, msg).toBeGreaterThan(1);
      expect([...iSaved].sort((a, b) => a - b), msg).toEqual(iSaved);
    };

    // Deutsch: drawer and "Kohorte wählen".
    const d = await openCompareDrawer(page);
    const drawerDe = (await optionLabels(d).allInnerTexts()).map((s) => s.trim());
    expectOrder(drawerDe, 'Alle Patienten', name, 'drawer (Deutsch)');
    await expect(optionRow(d, 'Alle Patienten').getByRole('checkbox')).toBeChecked();
    await page.keyboard.press('Escape');
    const selectDe = (await select.locator('option').allInnerTexts()).map((s) => s.trim());
    expectOrder(selectDe, 'Alle Patienten', name, '"Kohorte wählen" (Deutsch)');

    // English: both lists show "All patients" first and the "Filtered cohort" entry second.
    await switchLanguage(page, 'English');
    await expect(header).toHaveText(/^Active cohort: Filtered cohort/);
    const nameEn = (await header.locator('span').first().innerText()).trim();
    expect(nameEn.startsWith('Filtered cohort'), `header cohort name "${nameEn}"`).toBe(true);
    await page.getByRole('button', { name: 'Compare cohorts', exact: true }).click();
    const dEn = page.getByRole('complementary', { name: 'Compare Cohorts', exact: true });
    await expect(dEn.getByRole('checkbox').first()).toBeVisible();
    const drawerEn = (await optionLabels(dEn).allInnerTexts()).map((s) => s.trim());
    expectOrder(drawerEn, 'All patients', nameEn, 'drawer (English)');
    await page.keyboard.press('Escape');
    const selectEn = (await page.getByLabel('Select cohort', { exact: true }).locator('option').allInnerTexts())
      .map((s) => s.trim());
    expectOrder(selectEn, 'All patients', nameEn, '"Select cohort" (English)');
    await switchLanguage(page, 'Deutsch');

    // The drawer was closed with "Alle Patienten" selected; switch the base to "Testkohorte" and back.
    const panel = aggregatePanel(page);
    await expect(legendStartingWith(panel, 'Alle Patienten')).toBeVisible();
    await select.selectOption({ label: 'Testkohorte' });
    await expect(header).toHaveText(/^Aktive Kohorte: Testkohorte/);
    await select.selectOption({ label: name });
    await expect(header).toHaveText(/^Aktive Kohorte: /);
    await expect(header.locator('span').first()).toHaveText(name);
    await expect(legendStartingWith(panel, name)).toHaveText(`${name} (N=${headerCases} Patient:innen)`);
    await expect(legendStartingWith(panel, 'Alle Patienten')).toHaveText(/^Alle Patienten \(N=\d+ Patient:innen\)$/);
    const url = new URL(page.url());
    expect(url.searchParams.get('cohort'), 'no saved cohort in ?cohort=').toBeNull();
    expect(url.searchParams.get('cohorts')?.split(','), '?cohorts= keeps the filtered cohort as base')
      .toContain('__filtered_cohort__');
  } finally {
    await setExtraCohort(request, false);
  }
});

// Readings for "Zeitachsentitel steht unterhalb des Zeitbereichsreglers" (Q53):
// - "the x-axis title" = the visible SVG axis title (`.recharts-label`) with the exact text "Tag" / "Behandlung #" in a
//   Verläufe chart card; "the time range slider" = the card's Recharts Brush (`.recharts-brush`); "the x-axis tick
//   labels" = `.recharts-xAxis-tick-labels .recharts-cartesian-axis-tick-value`; "the legend" = the card's `.legend`.
// - "completely below" = the title's top edge is at or below the slider's bottom edge (screen boxes);
//   "overlaps" = the two boxes intersect with positive area; "drawn in full inside its chart card" = the title box lies
//   inside the card box and inside the chart's SVG surface (which clips its content).
// - In the comparison both x-axis settings are checked, so the clause holds for "Tag" and "Behandlung #".
type ScreenBox = { x: number; y: number; width: number; height: number };

function intersects(a: ScreenBox, b: ScreenBox): boolean {
  return Math.min(a.x + a.width, b.x + b.width) > Math.max(a.x, b.x)
    && Math.min(a.y + a.height, b.y + b.height) > Math.max(a.y, b.y);
}

function inside(inner: ScreenBox, outer: ScreenBox): boolean {
  const tol = 0.5;
  return inner.x >= outer.x - tol && inner.y >= outer.y - tol
    && inner.x + inner.width <= outer.x + outer.width + tol && inner.y + inner.height <= outer.y + outer.height + tol;
}

const fmtBox = (b: ScreenBox) => `[${b.x.toFixed(0)},${b.y.toFixed(0)} ${b.width.toFixed(0)}×${b.height.toFixed(0)}]`;

async function expectXTitleBelowSlider(page: Page, title: 'Tag' | 'Behandlung #', where: string): Promise<void> {
  const panels = chartPanels(page);
  await expect(panels.first()).toBeVisible({ timeout: 30_000 });
  const cards = await panels.all();
  expect(cards.length, `${where}: chart cards`).toBeGreaterThan(0);
  for (const card of cards) {
    const id = `${where} ${await card.getAttribute('data-testid')}`;
    const label = axisLabel(card, title);
    await expect(label, `${id}: x-axis title "${title}"`).toHaveCount(1);
    const brush = card.locator('.recharts-brush');
    await expect(brush, `${id}: time range slider`).toHaveCount(1);
    // All screen boxes in one round trip (per-element boundingBox() calls exceed the test timeout).
    const geo = await card.evaluate((root, text) => {
      const box = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      };
      const title = [...root.querySelectorAll('.recharts-label')].find((el) => el.textContent === text)!;
      return {
        t: box(title),
        b: box(root.querySelector('.recharts-brush')!),
        c: box(root),
        s: box(root.querySelector('svg.recharts-surface')!),
        ticks: [...root.querySelectorAll('.recharts-xAxis-tick-labels .recharts-cartesian-axis-tick-value')]
          .map((el) => ({ text: el.textContent ?? '', box: box(el) })),
        legends: [...root.querySelectorAll('.legend')].map(box),
      };
    }, title);
    const { t, b, c, s } = geo;
    expect(t.y, `${id}: title ${fmtBox(t)} completely below the slider ${fmtBox(b)}`).toBeGreaterThanOrEqual(b.y + b.height);
    expect(intersects(t, b), `${id}: title ${fmtBox(t)} overlaps the slider ${fmtBox(b)}`).toBe(false);
    expect(geo.ticks.length, `${id}: x-axis tick labels`).toBeGreaterThan(0);
    for (const k of geo.ticks) {
      expect(intersects(t, k.box), `${id}: title ${fmtBox(t)} overlaps tick "${k.text}" ${fmtBox(k.box)}`).toBe(false);
    }
    expect(geo.legends.length, `${id}: legend`).toBeGreaterThan(0);
    for (const l of geo.legends) {
      expect(intersects(t, l), `${id}: title ${fmtBox(t)} overlaps the legend ${fmtBox(l)}`).toBe(false);
    }
    expect(inside(t, c), `${id}: title ${fmtBox(t)} inside the card ${fmtBox(c)}`).toBe(true);
    expect(inside(t, s), `${id}: title ${fmtBox(t)} inside the chart surface ${fmtBox(s)}`).toBe(true);
  }
}

async function chooseXAxis(page: Page, name: 'Tage seit Baseline' | 'Anzahl Behandlungen'): Promise<void> {
  const settings = await openSettings(page);
  const radio = settings.getByRole('radio', { name, exact: true });
  await radio.check();
  await expect(radio).toBeChecked();
  await page.keyboard.press('Escape');
}

test('[Z0-P23] Zeitachsentitel steht unterhalb des Zeitbereichsreglers', async ({ page }) => {
  await openTab(page, 'Verläufe');
  await openMetric(page, 'visus');
  await expectXTitleBelowSlider(page, 'Tag', 'Visus');

  await chooseXAxis(page, 'Anzahl Behandlungen');
  await expectXTitleBelowSlider(page, 'Behandlung #', 'Visus, Anzahl Behandlungen');

  // Compare "Testkohorte" with "Alle Patienten" (preselected when the drawer opens from the single-cohort view).
  const d = await openCompareDrawer(page);
  await expect(optionRow(d, 'Alle Patienten').getByRole('checkbox')).toBeChecked();
  await page.keyboard.press('Escape');
  const trajectories = trajectoriesPanel(page);
  await expect(legendStartingWith(trajectories, 'Alle Patienten').first()).toBeVisible();
  await expect(legendStartingWith(trajectories, 'Testkohorte').first()).toBeVisible();
  await expectXTitleBelowSlider(page, 'Behandlung #', 'comparison, Anzahl Behandlungen');
  await chooseXAxis(page, 'Tage seit Baseline');
  await expectXTitleBelowSlider(page, 'Tag', 'comparison, Tage seit Baseline');
});

// --- Round-1 findings -----------------------------------------------------------------------------------------------

test('[Z0-P23] Z0-R1-F2 Alter-vs-Visus-Punkte in der Farbe der Kohorte wie auf Verläufe', async ({ page }) => {
  // UIR-AGG-015 (amended 2026-12-08): one colour per cohort, the colour of that cohort on "Verläufe".
  for (const dark of [false, true]) {
    const theme = dark ? 'Dunkel' : 'Hell';
    if (dark) await switchToDarkTheme(page);
    await openTab(page, 'Aggregiert');
    const point = aggregatePanel(page).getByTestId('age-visus-chart').locator('.recharts-scatter .recharts-symbols').first();
    await expect(point).toBeVisible();
    const pointColour = await srgb(page, (await point.getAttribute('fill'))!);
    await openTab(page, 'Verläufe');
    await openMetric(page, 'visus');
    const median = trajectoriesPanel(page).getByTestId('outcomes-panel-od').locator('.series-median .recharts-line-curve').first();
    await expect(median).toBeAttached();
    expect(pointColour, `${theme}: points = the cohort's median colour on Verläufe`)
      .toBe(await srgb(page, (await median.getAttribute('stroke'))!));
  }

  await openTab(page, 'Aggregiert');
  await compareWith(page, 'Vergleichskohorte');
  const scatters = aggregatePanel(page).getByTestId('compare-age-visus').locator('.recharts-scatter');
  await expect(scatters).toHaveCount(2);
  const fills = [];
  for (const sc of await scatters.all()) fills.push(await srgb(page, (await sc.locator('.recharts-symbols').first().getAttribute('fill'))!));
  await openTab(page, 'Verläufe');
  await openMetric(page, 'visus');
  const legend = [
    await srgb(page, await legendSwatchColour(trajectoriesPanel(page), 'Testkohorte')),
    await srgb(page, await legendSwatchColour(trajectoriesPanel(page), 'Vergleichskohorte')),
  ];
  expect(fills, 'Dunkel, comparison: points of each cohort in its colour on Verläufe').toEqual(legend);
});

test('[Z0-P23] Z0-R1-F4 Kohorten-Referenz anzeigen bleibt beim Wechsel zu einem anderen Fall angehakt', async ({ page }) => {
  // UIR-CASE-018 as amended by Q62 a (C18): highlights reset; the ticked comparison cohort stays ticked when the new
  // case belongs to it, and the cohort reference stays shown (the header checkbox is removed, Q61 a).
  // "amber highlight" = a Behandlungsverlauf tile or injection row with the amber emphasis (class *amber-300).
  const amber = page.locator('div[class*="amber-300"]');
  await openCaseOfTestkohorte(page);
  await page.locator('div[role="button"][class*="min-w-[40px]"]').first().click();
  await expect(amber.first()).toBeVisible();
  await compareButton(page).click();
  const before = caseCompareDrawer(page);
  await optionRow(before, 'Testkohorte').getByRole('checkbox').click();
  await expect(optionRow(before, 'Testkohorte').getByRole('checkbox')).toBeChecked();
  await expect(optionRow(before, 'Alle Patienten').getByRole('checkbox')).not.toBeChecked();
  await page.keyboard.press('Escape');
  await expect(cohortLegendEntries(page).first()).toBeVisible();

  await openAnotherCaseOfTestkohorte(page);
  await expect(amber).toHaveCount(0);
  await expect(cohortLegendEntries(page).first()).toBeVisible();
  await compareButton(page).click();
  await expect(optionRow(caseCompareDrawer(page), 'Testkohorte').getByRole('checkbox')).toBeChecked();
  await expect(optionRow(caseCompareDrawer(page), 'Alle Patienten').getByRole('checkbox')).not.toBeChecked();
});

test('[Z0-P23] Z0-R1-F5 IOD mit Kohorten-Referenz zeigt ganze Monate auf der x-Achse', async ({ page }) => {
  // UIR-CASE-045: only integer month ticks, axis title "Monate seit Erstvisite".
  const iopCount = (c: (typeof allCases)[number]) =>
    c.observations.filter((o) => o.code?.coding?.some((cd) => cd.code === '56844-4')).length;
  const target = [...allCases].sort((a, b) => iopCount(b) - iopCount(a))[0];
  expect(iopCount(target)).toBeGreaterThan(2);
  await page.goto(`/case/${encodeURIComponent(target.id)}`);
  await expect(page.getByTestId('visus-crt-chart')).toBeVisible();
  // Amended (Z0-R2-F1, Q61 a): the reference is switched on by ticking a cohort in "Kohorten vergleichen".
  await tickCaseCohort(page, 'Alle Patienten');
  const card = page.locator('h3', { hasText: 'Augeninnendruck (IOD)' }).locator('xpath=ancestor::div[contains(@class,"rounded-xl")][1]');
  await expect(card.locator('.recharts-label').filter({ hasText: /^Monate seit Erstvisite$/ })).toHaveCount(1);
  const xs = await tickLabels(card, 'x');
  expect(xs.length).toBeGreaterThan(1);
  for (const l of xs) expect(/^-?\d+$/.test(l.replace('−', '-')), `IOD x tick "${l}" is a whole number`).toBe(true);
});

test('[Z0-P23] Z0-R1-F7 Leerzustand der Verläufe ist im Theme Dunkel lesbar', async ({ page }) => {
  // UIR-TRAJ-017.
  await switchToDarkTheme(page);
  await page.goto('/analysis?tab=trajectories&cohort=does-not-exist');
  await expectReadableText(page.getByRole('heading', { name: 'Keine Patient:innen in dieser Kohorte', exact: true }), 'empty-state title');
});

test('[Z0-P23] Z0-R1-F8 Median hat in OD, OS und OD+OS dieselbe Farbe und ist im Theme Dunkel sichtbar', async ({ page }) => {
  // UIR-TRAJ-041 (amended 2026-12-08) and scenario "Einheitliches Erscheinungsbild der Diagramme".
  await openTab(page, 'Verläufe');
  await openMetric(page, 'visus');
  for (const dark of [false, true]) {
    if (dark) await switchToDarkTheme(page);
    await expect(chartPanels(page)).toHaveCount(3, { timeout: 30_000 });
    const strokes: string[] = [];
    for (const card of await chartPanels(page).all()) {
      const median = card.locator('.series-median .recharts-line-curve').first();
      await expect(median).toBeAttached();
      const stroke = (await median.getAttribute('stroke'))!;
      strokes.push(await srgb(page, stroke));
      if (dark) {
        const { ratio } = await contrastOf(card, stroke);
        expect(ratio, `median on the dark card: ${ratio.toFixed(2)}:1 ≥ 3:1`).toBeGreaterThanOrEqual(3);
      }
    }
    expect(new Set(strokes).size, `one median colour in OD, OS and OD+OS (${strokes.join(' / ')})`).toBe(1);
  }
});

test('[Z0-P23] Z0-R1-F9 Überschrift der Verläufe mit dem Kohortennamen ist im Theme Dunkel lesbar', async ({ page }) => {
  // UIR-TRAJ-042.
  await switchToDarkTheme(page);
  await openTab(page, 'Verläufe');
  await expectReadableText(trajectoriesPanel(page).getByRole('heading', { name: 'Testkohorte', exact: true }), 'Verläufe heading');
});

test('[Z0-P23] Z0-R1-F10 Englischer Mouseover im Alter-vs-Visus-Diagramm ohne deutsche Einheit', async ({ page }) => {
  // UIR-TRAJ-045: "Age: 62 J." in English is a German unit; the English heading reads "Age: <n> yr".
  await openTab(page, 'Aggregiert');
  await switchLanguage(page, 'English');
  const point = aggregatePanel(page).getByTestId('age-visus-chart').locator('.recharts-scatter-symbol').first();
  await expect(point).toBeVisible();
  await hoverUntilTooltip(page, point, aggregatePanel(page).getByTestId('age-visus-chart').locator('.recharts-scatter-symbol'));
  await expectTooltipFormat(page, /^Age: \d+ yr$/);
  const ticks = await tickLabels(aggregatePanel(page).getByTestId('age-visus-chart'), 'x');
  for (const l of ticks) expect(l, `English age tick "${l}" has no German unit`).not.toMatch(/J\./);
  await switchLanguage(page, 'Deutsch');
});

// Z0-R2-F1 (Q62 a, UIR-CASE-018; reviewer finding of this session): a case outside the ticked cohort ticks
// "Alle Patienten", and that choice carries on to the next case; nothing ticked stays nothing ticked.
async function openCaseOfVergleichskohorte(page: Page): Promise<void> {
  await page.goto('/cohort');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();
  await page.getByRole('button', { name: /^Gespeicherte Suchen/ }).click();
  await savedRow(page, 'Vergleichskohorte')
    .getByRole('button', { name: 'Kohorte „Vergleichskohorte“ laden', exact: true })
    .click();
  await expect(page.getByText('Geladene Kohorte: Vergleichskohorte', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Detailansicht', exact: true }).click();
  await page.locator('tbody tr').first().click();
  await page.waitForURL(/\/case\//);
  await expect(page.getByTestId('visus-crt-chart')).toBeVisible();
}

async function tickedCaseOptions(page: Page): Promise<string[]> {
  await compareButton(page).click();
  const d = caseCompareDrawer(page);
  await expect(d.getByRole('checkbox').first()).toBeVisible();
  const ticked = await d
    .locator('label')
    .filter({ has: page.locator('input[type="checkbox"]:checked') })
    .locator('[data-compare-option-label]')
    .allInnerTexts();
  await page.keyboard.press('Escape');
  return ticked.map((l) => l.replace(/ \(N=\d+ Patient:innen\)$/, '').trim());
}

test('[Z0-P23] Z0-R2-F1 Fall außerhalb der Vergleichskohorte zeigt Alle Patienten, und diese Wahl bleibt', async ({ page }) => {
  await openCaseOfTestkohorte(page);
  await tickCaseCohort(page, 'Testkohorte');
  // "Vergleichskohorte" (age ≤ 60) and "Testkohorte" (age ≥ 70) share no case.
  await openCaseOfVergleichskohorte(page);
  expect(await tickedCaseOptions(page)).toEqual(['Alle Patienten']);
  await expect(cohortLegendEntries(page).first()).toBeVisible();
  await openCaseOfTestkohorte(page);
  expect(await tickedCaseOptions(page), 'the choice on the previous case was "Alle Patienten"').toEqual(['Alle Patienten']);

  // Nothing ticked stays nothing ticked.
  await compareButton(page).click();
  await optionRow(caseCompareDrawer(page), 'Alle Patienten').getByRole('checkbox').uncheck();
  await page.keyboard.press('Escape');
  await openCaseOfVergleichskohorte(page);
  expect(await tickedCaseOptions(page)).toEqual([]);
  await expect(cohortLegendEntries(page)).toHaveCount(0);
});

test('[Z0-P23] Z0-R2-F1 Englische Einzelfallansicht: Vergleich nur über Compare cohorts', async ({ page }) => {
  // PLAN Q63: EN wording "Compare cohorts", "Show cohort reference", "Cohort median visual acuity".
  await openCaseOfTestkohorte(page);
  await page.evaluate(() => localStorage.setItem('emd-locale', 'en'));
  await page.reload();
  await expect(page.getByTestId('visus-crt-chart')).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Show cohort reference', exact: true })).toHaveCount(0);
  await page.getByRole('button', { name: 'Compare cohorts', exact: true }).click();
  const d = page.getByRole('complementary', { name: 'Select comparison cohort', exact: true });
  await expect(d.locator('input[type="checkbox"]:checked')).toHaveCount(0);
  const all = d.locator('label').filter({ hasText: /^All patients \(N=/ }).getByRole('checkbox');
  await all.check();
  await expect(all).toBeChecked();
  await page.keyboard.press('Escape');
  const median = page
    .getByTestId('visus-crt-chart')
    .locator('.recharts-legend-wrapper li')
    .filter({ hasText: /^\s*Cohort median visual acuity\s*$/ });
  await expect(median).toHaveCount(1);
  await page.getByRole('button', { name: 'Compare cohorts', exact: true }).click();
  await all.uncheck();
  await page.keyboard.press('Escape');
  await expect(median).toHaveCount(0);
  await page.evaluate(() => localStorage.setItem('emd-locale', 'de'));
});
