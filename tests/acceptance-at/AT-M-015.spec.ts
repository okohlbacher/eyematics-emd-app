// Acceptance-defect test AT-M-015 (acceptance/AT/AT-M-015.feature): Diagnoseverteilung als horizontales Balkendiagramm
// (UIR-AGG-012, UIR-AGG-016, UIR-AGG-020). Synthetic data only.
// Operationalisation [assessment]:
// - "I open Analyse → Aggregiert with Alle Patienten" = /analysis, tab "Aggregiert" selected, the active-cohort line
//   (data-testid "analysis-active-cohort") names "Alle Patienten" (as in AT-M-016).
// - "the card X" = the chart card (div.rounded-xl) of the Aggregiert panel whose h3 reads exactly X; in the compare view
//   the card data-testid "compare-diagnosis".
// - "a pie chart" = any Recharts pie (`.recharts-pie`, `.recharts-pie-sector`) in the card.
// - "a bar" = a drawn Recharts bar rectangle (`.recharts-bar-rectangle path`); "the bar labels" = the category tick
//   texts of the y-axis (`.recharts-yAxis-tick-labels .recharts-cartesian-axis-tick-value`); "in full" = a tick's text content equals the name
//   (a word-wrapped or truncated tick does not). "horizontal" = all bars start at the same x, and each bar sits in the
//   row of one label. "one bar per diagnosis" = as many bars and labels as entries in the diagnosis legend beside the
//   chart (aria-label "Diagnoselegende mit Abkürzungen und vollständigen Namen", UIR-AGG-012), and the labels are the
//   legend's names.
// - "the hint under X" = the paragraph directly after the card title (`h3 + p`).
// - "the longest bar" = the bar rectangle with the largest width; "the length of that bar on the axis" = the x-axis
//   value at its right edge, interpolated linearly between the tick lines of the first and last numeric x-axis tick
//   (tolerance max(1, 2 % of the axis maximum)).
// - "the tooltip" = the shared chart tooltip box (data-testid "chart-tooltip"): heading [data-tooltip-heading], rows
//   [data-tooltip-row]. "Fälle: N" = a row reading exactly "Fälle: <N>"; in the compare view "<Kohorte> … Fälle: N" =
//   a row starting with the cohort name and ending in "Fälle: <N>", N = the number of Condition resources with that
//   code in the cohort's synthetic cases (public/data, shared applyFilters; 0 included).
// - Saved cohorts "AMD-Test" (SNOMED 267718000) and "DR" (SNOMED 312898008) belong to `admin` and are re-created via
//   the API on each run (as in AT-M-016). Opening the drawer from "Alle Patienten" preselects it (Z0-P05); it stays.
// - "in the colour of the cohort legend" = every bar rectangle of a cohort's bar series has the computed fill of that
//   cohort's swatch in the cohort legend (`.legend .legendtext` + [data-legend-swatch]); each cohort has exactly one
//   series. "one per diagnosis and cohort" = within a series at most one bar per label row, and for "AMD-Test" and
//   "DR" one bar for every diagnosis with N > 0 (a count of 0 draws no bar).
// - "I click English" = the sidebar-footer button "English" (UIR-AGG-020).
// - @visual "completely visible" (DOM proxy): every label's bounding box lies inside the card and inside the chart's
//   SVG, no two label boxes intersect and no label box intersects a bar; labels = the y-axis ticks (or, before the fix,
//   the pie labels `.recharts-pie-label-text`). The visual check itself stays in the browser pass.
import type { APIRequestContext, Locator, Page } from '@playwright/test';

import { applyFilters, extractPatientCases } from '../../shared/patientCases';
import type { CohortFilter } from '../../shared/types/fhir';
import { expect, test } from '../acceptance/fixtures';
import { apiToken, bearer, hoverUntilTooltip, localBundles, waitForStableRects } from './helpers';

test.describe.configure({ timeout: 120_000 });

const SNOMED_AMD = '267718000';
const SNOMED_DR = '312898008';
const COHORTS: Record<'AMD-Test' | 'DR', CohortFilter> = {
  'AMD-Test': { diagnosis: [SNOMED_AMD] },
  DR: { diagnosis: [SNOMED_DR] },
};
const LEGEND_LIST = 'Diagnoselegende mit Abkürzungen und vollständigen Namen';
// A bar is the drawn rectangle path; Recharts 3 draws it only once its width is > 0 (animated from 0).
const BARS = '.recharts-bar-rectangle path';
// Recharts 3 renders axis tick labels in a z-index layer of their own, outside `.recharts-yAxis` / `.recharts-xAxis`.
const Y_TICKS = '.recharts-yAxis-tick-labels .recharts-cartesian-axis-tick-value';
const X_TICKS = '.recharts-xAxis-tick-labels .recharts-cartesian-axis-tick-value';
const X_TICK_LINES = '.recharts-xAxis-tick-lines .recharts-cartesian-axis-tick-line';

interface Box { x: number; y: number; w: number; h: number; text: string }

// ---- Synthetic expectations ----------------------------------------------------------------------------------------

function cohortCases(name: keyof typeof COHORTS) {
  const all = extractPatientCases(localBundles() as unknown as Parameters<typeof extractPatientCases>[0]);
  return applyFilters(all, COHORTS[name]);
}

/** Condition resources per diagnosis code in the synthetic cases of a saved cohort. */
function conditionCounts(name: keyof typeof COHORTS): Map<string, number> {
  const out = new Map<string, number>();
  for (const c of cohortCases(name)) {
    for (const cond of c.conditions) {
      const code = cond.code.coding[0]?.code ?? '';
      out.set(code, (out.get(code) ?? 0) + 1);
    }
  }
  return out;
}

// ---- Page helpers ----------------------------------------------------------------------------------------------------

async function openAggregateAllPatients(page: Page): Promise<void> {
  await page.goto('/analysis');
  const tab = page.getByRole('tab', { name: 'Aggregiert', exact: true });
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('analysis-active-cohort')).toContainText('Alle Patienten');
}

function aggregatePanel(page: Page): Locator {
  return page.getByTestId('analysis-tab-aggregate');
}

/** The single-view chart card titled exactly `title`. */
function card(page: Page, title: string): Locator {
  return aggregatePanel(page)
    .locator('div.rounded-xl')
    .filter({ has: page.getByRole('heading', { level: 3, name: title, exact: true }) });
}

async function boxesOf(loc: Locator): Promise<Box[]> {
  return loc.evaluateAll((els) => els.map((e) => {
    const r = e.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height, text: e.textContent ?? '' };
  }));
}

const centreY = (b: Box) => b.y + b.h / 2;
const intersects = (a: Box, b: Box) =>
  Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 0.5 && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 0.5;

/** The y-axis label nearest to the vertical centre of `b`. */
function rowOf(b: Box, labels: Box[]): Box {
  return labels.reduce((best, l) => (Math.abs(centreY(l) - centreY(b)) < Math.abs(centreY(best) - centreY(b)) ? l : best));
}

/** Names of the diagnosis legend beside the single-view chart (first line "<Name> (<N>)" of each entry). */
async function legendNames(page: Page): Promise<string[]> {
  const items = page.getByRole('list', { name: LEGEND_LIST, exact: true }).getByRole('listitem');
  await expect(items.first()).toBeVisible();
  const texts = await items.evaluateAll((els) => els.map((e) => e.querySelector(':scope > div > div')?.textContent ?? ''));
  return texts.map((t) => t.replace(/\s*\(\d+\)\s*$/, '').trim());
}

/** Waits until bars are drawn and stopped animating (an empty match would count as stable at once). */
async function waitForBars(scope: Locator): Promise<void> {
  await expect(scope.locator(BARS).first(), 'a drawn bar').toBeVisible();
  await waitForStableRects(scope.locator(BARS));
}

/** Waits until the bar marks stopped animating and returns the bar boxes and y-axis label boxes of `scope`. */
async function barsAndLabels(scope: Locator): Promise<{ bars: Box[]; labels: Box[] }> {
  await waitForBars(scope);
  return { bars: await boxesOf(scope.locator(BARS)), labels: await boxesOf(scope.locator(Y_TICKS)) };
}

function parseTick(text: string, locale: 'de' | 'en'): number {
  return Number(locale === 'de' ? text.replace(/\./g, '').replace(',', '.') : text.replace(/,/g, ''));
}

/**
 * The x-axis value at client x-coordinate `x`, from the first and last numeric x-axis tick. A tick's position is its
 * tick line (Recharts shifts an edge label inward and drops crowded labels; lines and labels stay paired in order).
 */
async function axisValueAt(scope: Locator, x: number, locale: 'de' | 'en'): Promise<{ value: number; max: number }> {
  const labels = await boxesOf(scope.locator(X_TICKS));
  const lines = await boxesOf(scope.locator(X_TICK_LINES));
  expect(lines.length, 'one x-axis tick line per tick label').toBe(labels.length);
  const ticks = labels
    .map((b, i) => ({ x: lines[i].x + lines[i].w / 2, v: parseTick(b.text.trim(), locale) }))
    .filter((t) => Number.isFinite(t.v))
    .sort((a, b) => a.x - b.x);
  expect(ticks.length, 'numeric x-axis ticks').toBeGreaterThanOrEqual(2);
  const [a, b] = [ticks[0], ticks[ticks.length - 1]];
  return { value: a.v + ((x - a.x) * (b.v - a.v)) / (b.x - a.x), max: b.v };
}

function tooltip(page: Page): Locator {
  return page.getByTestId('chart-tooltip').filter({ visible: true }).first();
}

/** Hovers the longest bar of `scope` and returns the tooltip and the bar's length read on the x-axis. */
async function hoverLongestBar(page: Page, scope: Locator, locale: 'de' | 'en'): Promise<{ tip: Locator; length: number; max: number }> {
  const { bars } = await barsAndLabels(scope);
  expect(bars.length, 'bars in the card').toBeGreaterThan(0);
  const longest = bars.reduce((best, b, i) => (b.w > bars[best].w ? i : best), 0);
  const { value, max } = await axisValueAt(scope, bars[longest].x + bars[longest].w, locale);
  await hoverUntilTooltip(page, scope.locator(BARS).nth(longest), scope.locator(BARS));
  return { tip: tooltip(page), length: value, max };
}

async function expectNoPie(scope: Locator): Promise<void> {
  await expect(scope.locator('.recharts-pie, .recharts-pie-sector'), 'pie chart in the card').toHaveCount(0);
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

/** Given the saved cohorts exist / When I open "Kohorten vergleichen" and select "AMD-Test" and "DR". */
async function compareAmdAndDr(page: Page, request: APIRequestContext): Promise<Locator> {
  await seedCohorts(request);
  await page.reload();
  await expect(page.getByRole('tab', { name: 'Aggregiert', exact: true })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('button', { name: 'Kohorten vergleichen', exact: true }).click();
  const drawer = page.getByRole('complementary', { name: 'Kohorten vergleichen', exact: true });
  const option = (name: string) =>
    drawer
      .locator('label')
      .filter({ has: page.locator('[data-compare-option-label]', { hasText: new RegExp(`^${name} \\(N=`) }) })
      .getByRole('checkbox');
  await expect(option('Alle Patienten')).toBeChecked();
  for (const name of Object.keys(COHORTS)) {
    await option(name).check();
    await expect(option(name)).toBeChecked();
  }
  await page.keyboard.press('Escape');
  const compare = aggregatePanel(page).getByTestId('compare-diagnosis');
  await expect(compare).toBeVisible();
  await expect(compare.getByRole('heading', { level: 3, name: 'Diagnoseverteilung nach Kohorte', exact: true })).toBeVisible();
  return compare;
}

/** Computed background colour of the cohort-legend swatch of `name`. */
async function legendColour(page: Page, name: string): Promise<string> {
  const entry = aggregatePanel(page).locator('.legend .legendtext').filter({ hasText: new RegExp(`^${name} \\(N=`) });
  await expect(entry).toHaveCount(1);
  return entry.locator('xpath=ancestor::li[1]').locator('[data-legend-swatch]').first()
    .evaluate((el) => getComputedStyle(el).backgroundColor);
}

/** Bar series of the compare card with the computed fill of each of its bars. */
async function seriesOf(scope: Locator): Promise<{ fills: string[]; bars: Box[] }[]> {
  const layers = scope.locator('.recharts-bar');
  const out: { fills: string[]; bars: Box[] }[] = [];
  for (let i = 0; i < (await layers.count()); i++) {
    const paths = layers.nth(i).locator(BARS);
    out.push({
      fills: await paths.evaluateAll((els) => els.map((e) => getComputedStyle(e).fill)),
      bars: await boxesOf(paths),
    });
  }
  return out;
}

/** "every diagnosis label is completely visible": inside card and SVG, no label/label or label/bar overlap. */
async function expectLabelsReadable(scope: Locator, names: string[]): Promise<void> {
  await waitForStableRects(scope.locator(BARS));
  if ((await scope.locator('.recharts-pie').count()) === 0) await waitForBars(scope);
  const labelSel = `${Y_TICKS}, .recharts-pie-label-text`;
  const labels = await boxesOf(scope.locator(labelSel));
  const bars = await boxesOf(scope.locator(BARS));
  const [cardBox] = await boxesOf(scope);
  const svgs = await boxesOf(scope.locator('svg.recharts-surface'));
  const svgOf = (l: Box) => svgs.find((s) => l.y + l.h / 2 >= s.y && l.y + l.h / 2 <= s.y + s.h) ?? svgs[0];
  const inside = (l: Box, c: Box) => l.x >= c.x - 0.5 && l.x + l.w <= c.x + c.w + 0.5 && l.y >= c.y - 0.5 && l.y + l.h <= c.y + c.h + 0.5;
  for (const l of labels) {
    expect(inside(l, cardBox), `label "${l.text}" lies inside the card`).toBe(true);
    expect(inside(l, svgOf(l)), `label "${l.text}" lies inside the chart area (not clipped)`).toBe(true);
    for (const o of labels) if (o !== l) expect(intersects(l, o), `labels "${l.text}" and "${o.text}" overlap`).toBe(false);
    for (const b of bars) expect(intersects(l, b), `label "${l.text}" overlaps a bar`).toBe(false);
  }
  const yLabels = await boxesOf(scope.locator(Y_TICKS));
  expect(yLabels.length, 'diagnosis labels on the y-axis').toBeGreaterThan(0);
  for (const l of yLabels) expect(names, `label "${l.text}" is a complete diagnosis name`).toContain(l.text);
}

// ---- Background --------------------------------------------------------------------------------------------------------

test.beforeEach(async ({ page, loginAs }) => {
  // Given the stored locale "emd-locale" is cleared
  await page.goto('/login');
  await page.evaluate(() => localStorage.removeItem('emd-locale'));
  // And I am logged in as "admin" / And the interface is German
  await loginAs('admin');
  // And I open "Analyse" → "Aggregiert" with "Alle Patienten"
  await openAggregateAllPatients(page);
  await expect(page.getByRole('heading', { level: 1, name: 'Kohortenanalyse' })).toBeVisible();
});

// ---- Scenarios ---------------------------------------------------------------------------------------------------------

test('[AT-M-015] Einzelansicht zeigt Balken statt Kreis', async ({ page }) => {
  const c = card(page, 'Diagnoseverteilung');
  await expect(c).toHaveCount(1);
  // Then the card "Diagnoseverteilung" shows one horizontal bar per diagnosis and no pie chart
  await expectNoPie(c);
  const names = await legendNames(page);
  const { bars, labels } = await barsAndLabels(c);
  expect(bars.length, 'one bar per diagnosis').toBe(names.length);
  expect(labels.map((l) => l.text).sort(), 'one label per diagnosis').toEqual([...names].sort());
  for (const b of bars) expect(Math.abs(b.x - bars[0].x), 'all bars start at the same x (horizontal)').toBeLessThan(1);
  const rows = bars.map((b) => rowOf(b, labels).text);
  expect(new Set(rows).size, 'each bar sits in the row of its own label').toBe(bars.length);
  // And the bar labels include "Diabetische Retinopathie" in full
  expect(labels.map((l) => l.text)).toContain('Diabetische Retinopathie');
  // And the hint under "Diagnoseverteilung" does not contain "Kuchenstücke"
  const hint = c.locator('h3 + p');
  await expect(hint).toHaveCount(1);
  await expect(hint).not.toContainText('Kuchenstücke');
});

test('[AT-M-015] Tooltip mit vollem Namen und Fallzahl', async ({ page }) => {
  const c = card(page, 'Diagnoseverteilung');
  await expect(c).toHaveCount(1);
  await expectNoPie(c);
  // When I hover the longest bar in "Diagnoseverteilung"
  const { tip, length, max } = await hoverLongestBar(page, c, 'de');
  // Then the tooltip shows "Altersbedingte Makuladegeneration (267718000)"
  await expect(tip.locator('[data-tooltip-heading]')).toHaveText('Altersbedingte Makuladegeneration (267718000)');
  // And the tooltip shows "Fälle: N" where N is the length of that bar on the axis
  const row = tip.locator('[data-tooltip-row]').filter({ hasText: /^Fälle: \d+$/ });
  await expect(row).toHaveCount(1);
  const n = Number(/(\d+)$/.exec((await row.innerText()).trim())![1]);
  expect(Math.abs(n - length), `"Fälle: ${n}" vs. bar length ${length.toFixed(1)} on the axis`).toBeLessThanOrEqual(Math.max(1, 0.02 * max));
});

test('[AT-M-015] Vergleichsansicht zeigt Balken statt Kreisen', async ({ page, request }) => {
  // Given the saved cohorts "AMD-Test" and "DR" exist / When I open "Kohorten vergleichen" and select both
  const compare = await compareAmdAndDr(page, request);
  // Then the card "Diagnoseverteilung nach Kohorte" shows horizontal bars, one per diagnosis and cohort in the colour of
  // the cohort legend, and no pie chart
  await expectNoPie(compare);
  const { bars, labels } = await barsAndLabels(compare);
  expect(bars.length, 'bars in the compare card').toBeGreaterThan(0);
  const series = await seriesOf(compare);
  const cohortNames = ['Alle Patienten', ...Object.keys(COHORTS)] as const;
  const left = Math.min(...bars.map((b) => b.x));
  const byCohort = new Map<string, { fills: string[]; bars: Box[] }>();
  for (const name of cohortNames) {
    const colour = await legendColour(page, name);
    const own = series.filter((s) => s.fills.length > 0 && s.fills.every((f) => f === colour));
    expect(own.length, `exactly one bar series in the legend colour ${colour} of "${name}"`).toBe(1);
    byCohort.set(name, own[0]);
    const rows = own[0].bars.map((b) => rowOf(b, labels).text);
    expect(new Set(rows).size, `"${name}": at most one bar per diagnosis`).toBe(rows.length);
    for (const b of own[0].bars) expect(Math.abs(b.x - left), `"${name}": bars start at the axis (horizontal)`).toBeLessThan(1);
  }
  for (const name of Object.keys(COHORTS) as (keyof typeof COHORTS)[]) {
    const nonZero = [...conditionCounts(name).values()].filter((v) => v > 0).length;
    expect(byCohort.get(name)!.bars.length, `"${name}": one bar per diagnosis with N > 0`).toBe(nonZero);
  }
  // And the bar labels include "Diabetische Retinopathie" in full
  const dr = labels.find((l) => l.text === 'Diabetische Retinopathie');
  expect(dr, 'label "Diabetische Retinopathie"').toBeDefined();
  // When I hover the bars of "Diabetische Retinopathie"
  const drBars = byCohort.get('DR')!.bars;
  const target = drBars.reduce((best, b, i) => (Math.abs(centreY(b) - centreY(dr!)) < Math.abs(centreY(drBars[best]) - centreY(dr!)) ? i : best), 0);
  expect(rowOf(drBars[target], labels).text, 'DR bar in the row "Diabetische Retinopathie"').toBe('Diabetische Retinopathie');
  const drIndex = series.indexOf(byCohort.get('DR')!);
  await hoverUntilTooltip(page, compare.locator('.recharts-bar').nth(drIndex).locator(BARS).nth(target), compare.locator(BARS));
  // Then the tooltip shows "Diabetische Retinopathie (312898008)"
  const tip = tooltip(page);
  await expect(tip.locator('[data-tooltip-heading]')).toHaveText('Diabetische Retinopathie (312898008)');
  // And the tooltip shows "AMD-Test" and "DR", each with "Fälle: N"
  for (const name of Object.keys(COHORTS) as (keyof typeof COHORTS)[]) {
    const row = tip.locator('[data-tooltip-row]').filter({ hasText: new RegExp(`^${name}(?![\\w-]).*Fälle: \\d+$`) });
    await expect(row, `tooltip row of "${name}" with "Fälle: N"`).toHaveCount(1);
    const n = Number(/Fälle: (\d+)$/.exec((await row.innerText()).trim())![1]);
    expect(n, `"${name}": Fälle = Conditions "Diabetische Retinopathie" in the cohort`).toBe(conditionCounts(name).get(SNOMED_DR) ?? 0);
  }
});

test('[AT-M-015] Sprache folgt der Oberfläche', async ({ page }) => {
  // When I click "English"
  await page.getByRole('button', { name: 'English', exact: true }).click();
  // Then the card is titled "Diagnosis Distribution"
  const c = card(page, 'Diagnosis Distribution');
  await expect(c).toHaveCount(1);
  await expectNoPie(c);
  // And the bar labels include "Diabetic Retinopathy" / And do not include "Diabetische Retinopathie"
  const ticks = c.locator(Y_TICKS);
  await expect.poll(async () => ticks.allTextContents(), { timeout: 10_000 }).toContain('Diabetic Retinopathy');
  expect(await ticks.allTextContents()).not.toContain('Diabetische Retinopathie');
  // When I hover the longest bar in "Diagnosis Distribution"
  const { tip } = await hoverLongestBar(page, c, 'en');
  // Then the tooltip shows "Age-related macular degeneration (267718000)" and "Cases: N"
  await expect(tip.locator('[data-tooltip-heading]')).toHaveText('Age-related macular degeneration (267718000)');
  await expect(tip.locator('[data-tooltip-row]').filter({ hasText: /^Cases: \d+$/ })).toHaveCount(1);
});

test('[AT-M-015] Diagnosenamen sind vollständig lesbar', async ({ page, request }) => {
  // Given the browser window is 1280 × 800 px
  await page.setViewportSize({ width: 1280, height: 800 });
  // When I look at "Diagnoseverteilung" …
  const c = card(page, 'Diagnoseverteilung');
  await expect(c).toHaveCount(1);
  const names = await legendNames(page);
  // Then every diagnosis label is completely visible, not cut off and not overlapping another label or bar
  await expectLabelsReadable(c, names);
  // … and, with "AMD-Test" and "DR" compared, at "Diagnoseverteilung nach Kohorte"
  const compare = await compareAmdAndDr(page, request);
  await expectLabelsReadable(compare, names);
});
