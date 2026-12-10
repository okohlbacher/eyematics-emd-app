// Acceptance-defect tests AT-M-005 (acceptance/AT/AT-M-005.feature): Englische Oberfläche ohne deutsche Restbegriffe
// (UIR-THEME-010; decision: English term for "Visus" = "Visual acuity"). Synthetic data only.
// Operationalisation [assessment]:
// - "label, heading, axis title or chart title" = the rendered text of <main>: its innerText (HTML labels, headings,
//   legends, table headers, buttons), the text of every SVG <text> (Recharts/Plotly axis and chart titles) and every
//   <option>. "contains Visus" is matched case-insensitively (/visus/i), so "visus" and German compounds count too.
// - "the visual acuity labels read Visual acuity": every visited view (Cohort, Trajectories, case view, Settings)
//   contains "Visual acuity", and no view shows the title-case variant "Visual Acuity".
// - Not covered (hover-only, not a label/heading/axis/chart title): chart tooltips; a cohort name generated from a
//   visual-acuity filter is not reached (no filter set).
// - The pages are reached through the sidebar and in-page clicks only (client-side routing, no reload).
import type { Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';

test.describe.configure({ timeout: 120_000 });

/** Background: stored locale cleared, logged in as admin, interface German (sidebar offers "English"). */
async function background(page: Page, loginAs: (user: string) => Promise<void>) {
  await page.goto('/login');
  await page.evaluate(() => localStorage.removeItem('emd-locale'));
  await loginAs('admin');
  await expect(page.locator('aside button', { hasText: /^English$/ }), 'interface is German').toBeVisible();
}

async function switchToEnglish(page: Page) {
  await page.locator('aside button', { hasText: /^English$/ }).click();
  await expect(page.locator('aside button', { hasText: /^Deutsch$/ })).toBeVisible();
}

/**
 * Every rendered text line of <main>, plus SVG text and <option> texts, the DOM text of headings, table headers,
 * labels, buttons and tabs (innerText follows CSS text-transform, e.g. upper-case table headers), and the title and
 * aria-label attributes (the label of icon-only controls such as the case-view timeline events).
 */
async function mainTexts(page: Page): Promise<string[]> {
  return page.locator('main').evaluate((m) => {
    const out = (m as HTMLElement).innerText.split('\n');
    const sel = 'svg text, option, h1, h2, h3, h4, h5, h6, th, label, button, [role="tab"]';
    for (const el of Array.from(m.querySelectorAll(sel))) out.push(el.textContent ?? '');
    for (const el of Array.from(m.querySelectorAll('[title], [aria-label]'))) {
      out.push(el.getAttribute('title') ?? '', el.getAttribute('aria-label') ?? '');
    }
    return out.map((s) => s.trim()).filter((s) => s !== '');
  });
}

async function checkView(page: Page, view: string, mustShowVisualAcuity: boolean) {
  const texts = await mainTexts(page);
  expect(texts.filter((s) => /visus/i.test(s)), `${view}: texts containing "Visus"`).toEqual([]);
  expect(texts.filter((s) => s.includes('Visual Acuity')), `${view}: texts with "Visual Acuity" instead of "Visual acuity"`).toEqual([]);
  if (mustShowVisualAcuity) {
    expect(texts.some((s) => s.includes('Visual acuity')), `${view}: a label reads "Visual acuity"`).toBe(true);
  }
}

const sidebar = (page: Page, name: string) => page.locator('aside nav a', { hasText: new RegExp(`^${name}$`) });

test('[AT-M-005] Visus heißt in der englischen Oberfläche Visual acuity', async ({ page, loginAs }) => {
  await background(page, loginAs);
  await switchToEnglish(page);

  // Cohort
  await sidebar(page, 'Cohort Builder').click();
  await page.waitForURL((u) => u.pathname === '/cohort');
  await page.getByRole('button', { name: 'Detailed view' }).click();
  const row = page.locator('main table tbody tr').first();
  await expect(row).toBeVisible();
  await checkView(page, 'Cohort', true);

  // Case view (row click in the cohort table)
  await row.click();
  await page.waitForURL((u) => u.pathname.startsWith('/case/'));
  await expect(page.locator('main .recharts-surface').first()).toBeVisible({ timeout: 30_000 });
  await page.waitForTimeout(1000);
  await checkView(page, 'case view', true);

  // Trajectories (Analysis → tab)
  await sidebar(page, 'Analysis').click();
  await page.waitForURL((u) => u.pathname === '/analysis');
  const tab = page.locator('[role="tab"][aria-controls="analysis-tab-trajectories"]');
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByTestId('metric-tab-visus')).toBeVisible({ timeout: 30_000 });
  await expect(page.locator('[data-testid="analysis-tab-trajectories"] svg text').first()).toBeAttached({ timeout: 30_000 });
  await page.waitForTimeout(1000);
  await checkView(page, 'Trajectories', true);

  // Settings
  await sidebar(page, 'Settings').click();
  await page.waitForURL((u) => u.pathname === '/settings');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.waitForTimeout(500);
  await checkView(page, 'Settings', true);

  // No reload happened: the interface is still English.
  await expect(page.locator('aside button', { hasText: /^Deutsch$/ })).toBeVisible();
});

test('[AT-M-005] Weitermachen-Einträge sind übersetzt', async ({ page, loginAs }) => {
  await background(page, loginAs);

  // Given: the continue list holds entries from "Analyse" and "Datenqualität" (recorded while German).
  await page.goto('/analysis');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.goto('/quality');
  await expect(page.getByRole('heading', { name: 'Datenqualität', level: 1 })).toBeVisible();
  const caseRow = page.locator('main button').filter({ has: page.locator('p.font-mono') }).first();
  await expect(caseRow).toBeVisible();
  await caseRow.click();
  await expect(page.locator('main [role="group"][aria-label="Status"]')).toBeVisible();
  await sidebar(page, 'Startseite').click();
  await page.waitForURL((u) => u.pathname === '/');

  const heading = page.getByText(/^(Weitermachen|Jump back in)$/);
  await expect(heading).toBeVisible();
  const entries = heading.locator('..').locator('div[role="button"]');
  const subs = async () => entries.evaluateAll((els) => els.map((e) => (e.querySelector(':scope > div > div:nth-child(2)')?.textContent ?? '').trim()));
  const before = await subs();
  expect(before, 'continue list (German) holds an "Analyse" entry').toContain('Analyse');
  expect(before, 'continue list (German) holds a "Datenqualität" entry').toContain('Datenqualität');

  await switchToEnglish(page);
  await expect(page.getByText('Jump back in', { exact: true })).toBeVisible();
  const after = await subs();
  expect(after.length, 'continue list entries after the switch').toBe(before.length);
  expect(after.filter((s) => s === 'Analyse' || s === 'Datenqualität'), 'sub-labels still German').toEqual([]);
});
