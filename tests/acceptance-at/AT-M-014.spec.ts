// Acceptance-defect tests AT-M-014 (acceptance/AT/AT-M-014.feature): Englische Oberfläche ohne "Visus" in
// Datenqualität, Dokumentationsqualität und Startseite (UIR-THEME-010; follow-up of AT-M-005). Synthetic data only.
// Operationalisation [assessment]:
// - "label, heading, table header or message" = the rendered text of <main> as in AT-M-005: its innerText, the DOM
//   text of headings, table headers, labels, buttons and tabs, and the title/aria-label attributes. "contains Visus"
//   is matched case-insensitively (/visus/i).
// - Excluded: the names of saved cohorts offered in the "Cohort" scope select on Data quality — user-entered data, not
//   interface labels (the /data volume keeps cohorts saved by earlier runs, possibly with "Visus" in their name).
// - "select a case": the first case of the Data quality case list is opened (its review table is shown). Per the
//   amendment of 2026-12-10 the label of the missing-visual-acuity row is verified by a unit test of QualityCaseDetail
//   (the demo data hold no case without visual acuity).
// - "Documentation quality including its plausibility ranges table": the collapsible table is expanded.
// - The pages are reached through the sidebar and in-page clicks only (client-side routing, no reload).
// - Scenario 2, "main label" = the first line (bold label) of a continue-list entry.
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

const sidebar = (page: Page, name: string) => page.locator('aside nav a', { hasText: new RegExp(`^${name}$`) });

/** Rendered texts of <main> (see header), without the saved-cohort names of the Data quality scope select. */
async function mainTexts(page: Page): Promise<string[]> {
  return page.locator('main').evaluate((m) => {
    const userData = new Set<string>();
    const scope = m.querySelector('select');
    if (scope && scope.querySelector('option[value="all"]')) {
      for (const o of Array.from(scope.querySelectorAll('option'))) {
        if (o.value !== 'all') userData.add((o.textContent ?? '').trim());
      }
    }
    const out = (m as HTMLElement).innerText.split('\n');
    const sel = 'h1, h2, h3, h4, h5, h6, th, td, label, button, summary, [role="tab"], [role="alert"], [role="status"]';
    for (const el of Array.from(m.querySelectorAll(sel))) out.push(el.textContent ?? '');
    for (const el of Array.from(m.querySelectorAll('[title], [aria-label]'))) {
      out.push(el.getAttribute('title') ?? '', el.getAttribute('aria-label') ?? '');
    }
    return out.map((s) => s.trim()).filter((s) => s !== '' && !userData.has(s));
  });
}

async function expectNoVisus(page: Page, view: string) {
  const texts = await mainTexts(page);
  expect(texts.filter((s) => /visus/i.test(s)), `${view}: texts containing "Visus"`).toEqual([]);
}

test('[AT-M-014] Datenqualität und Dokumentationsqualität ohne Visus', async ({ page, loginAs }) => {
  await background(page, loginAs);
  await switchToEnglish(page);

  // Data quality: select the first case of the list; its review table is shown.
  await sidebar(page, 'Data Quality').click();
  await page.waitForURL((u) => u.pathname === '/quality');
  const caseRows = page.locator('main button').filter({ has: page.locator('p.font-mono') });
  await expect(caseRows.first()).toBeVisible({ timeout: 30_000 });
  await caseRows.first().click();
  await expect(page.locator('main [role="group"][aria-label="Status"]')).toBeVisible();
  await page.waitForTimeout(500);
  await expectNoVisus(page, 'Data quality');

  // Documentation quality with the plausibility ranges table expanded.
  await sidebar(page, 'Documentation Quality').click();
  await page.waitForURL((u) => u.pathname === '/doc-quality');
  const ranges = page.getByTestId('plausibility-ranges-table');
  await expect(ranges).toBeVisible({ timeout: 30_000 });
  await ranges.locator('summary').click();
  await expect(ranges.locator('table tbody tr').first()).toBeVisible();
  await page.waitForTimeout(500);
  await expectNoVisus(page, 'Documentation quality');

  // No reload happened: the interface is still English.
  await expect(page.locator('aside button', { hasText: /^Deutsch$/ })).toBeVisible();
});

test('[AT-M-014] Weitermachen-Hauptlabel ist übersetzt', async ({ page, loginAs }) => {
  await background(page, loginAs);

  // Given: the continue list holds an "Analyse" entry without a saved search (recorded while German).
  await page.goto('/analysis');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await sidebar(page, 'Startseite').click();
  await page.waitForURL((u) => u.pathname === '/');

  const heading = page.getByText(/^(Weitermachen|Jump back in)$/);
  await expect(heading).toBeVisible();
  const entries = heading.locator('..').locator('div[role="button"]');
  const mains = async () => entries.evaluateAll((els) => els.map((e) => (e.querySelector(':scope > div > div:nth-child(1)')?.textContent ?? '').trim()));
  const before = await mains();
  expect(before, 'continue list (German) holds an entry labelled "Analyse"').toContain('Analyse');

  await switchToEnglish(page);
  await expect(page.getByText('Jump back in', { exact: true })).toBeVisible();
  const after = await mains();
  expect(after.length, 'continue list entries after the switch').toBe(before.length);
  expect(after.filter((s) => s === 'Analyse'), 'main labels still "Analyse"').toEqual([]);
});
