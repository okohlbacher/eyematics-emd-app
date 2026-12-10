// Acceptance-defect tests AT-M-002 (acceptance/AT/AT-M-002.feature): Diagnose-Tooltip in der Kohortentabelle zeigt den
// vollständigen Begriff; Zeilenklick öffnet den Fall mit demselben Pseudonym (UIR-COH-025). Synthetic data only.
// Test-lead clarification (NF, 2026-12-10): "does not show the code" = the tooltip is not the bare code; the full term
// with the code in parentheses, as in the Fallansicht, is acceptable.
import type { Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';

/** Background: Kohortenbildung → Detailansicht; returns the first table row once rows are rendered. */
async function background(page: Page) {
  await page.goto('/cohort');
  await page.getByRole('button', { name: 'Detailansicht' }).click();
  const row = page.locator('table tbody tr').first();
  await expect(row).toBeVisible();
  return row;
}

test('[AT-M-002] Tooltip zeigt den Diagnosebegriff statt des Codes', async ({ page, loginAs }) => {
  await loginAs('klinikleitung');
  const row = await background(page);
  const chips = row.locator('td').nth(3).locator('span[title]');
  const diagnosis = chips.first();
  await diagnosis.hover();
  await page.waitForTimeout(1000);
  const tooltip = await diagnosis.getAttribute('title');
  expect(tooltip, 'native tooltip (title) of the first diagnosis').toContain('Altersbedingte Makuladegeneration');
  expect(tooltip?.trim(), 'tooltip is not the bare code').not.toBe('267718000');
  // Every diagnosis of that row carries a full term, not a bare code (SNOMED digits or ICD-10 like "I25.1").
  const titles = await chips.evaluateAll((els) => els.map((e) => e.getAttribute('title') ?? ''));
  expect(titles.length, 'diagnosis chips in the first row').toBeGreaterThan(0);
  for (const t of titles) {
    expect(t.trim(), `tooltip "${t}" is not a bare code`).not.toMatch(/^[A-Z]?\d[\d.]*$/);
    expect(t, `tooltip "${t}" contains a term`).toMatch(/\p{L}{3,}/u);
  }
});

test('[AT-M-002] Zeilenklick öffnet den Fall mit demselben Pseudonym', async ({ page, loginAs }) => {
  await loginAs('klinikleitung');
  const row = await background(page);
  const clicked = (await row.locator('td').first().innerText()).trim();
  expect(clicked, 'pseudonym of the first row').toBe('EM-UKA-0001');
  await row.click();
  await page.waitForURL((url) => url.pathname === '/case/pat-uka-001');
  await expect(page.getByRole('heading', { level: 1, name: 'EM-UKA-0001', exact: true })).toBeVisible();
});
