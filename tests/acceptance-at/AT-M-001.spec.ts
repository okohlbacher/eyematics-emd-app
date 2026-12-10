// Acceptance-defect tests AT-M-001 (acceptance/AT/AT-M-001.feature): Kohortenfilter bleiben nach Reload und
// Zurück-Navigation unverändert (UIR-COH-014). Synthetic data only.
import type { Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';
import { cohortCount, filterGroup } from './helpers';

const AMD = 'AMD (Altersbedingte Makuladegeneration)';

/** Background: AMD ticked, Alter 60–70, Visus Min 0,5; returns the noted number of "Fälle". */
async function background(page: Page): Promise<number> {
  await page.goto('/cohort');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();
  await filterGroup(page, 'Diagnose').getByText(AMD).click();
  const age = filterGroup(page, 'Alter (Jahre)');
  await age.getByPlaceholder('Min').fill('60');
  await age.getByPlaceholder('Max').fill('70');
  await filterGroup(page, 'Visus (0.0').getByPlaceholder('0,0').fill('0,5');
  return cohortCount(page);
}

async function expectUnchanged(page: Page, noted: number): Promise<void> {
  await expect(filterGroup(page, 'Diagnose').getByRole('checkbox', { name: AMD })).toBeChecked();
  const age = filterGroup(page, 'Alter (Jahre)');
  await expect(age.getByPlaceholder('Min')).toHaveValue('60');
  await expect(age.getByPlaceholder('Max')).toHaveValue('70');
  const visus = filterGroup(page, 'Visus (0.0');
  await expect(visus.getByPlaceholder('0,0')).toHaveValue('0,5');
  await expect(visus.getByPlaceholder('1,0')).toHaveValue('');
  await expect(page.getByText('Visus muss im Bereich 0–1 liegen')).toHaveCount(0);
  expect(await cohortCount(page), 'displayed number of Fälle').toBe(noted);
}

test('[AT-M-001] Reload behält Filterwerte und Fallzahl', async ({ page, loginAs }) => {
  await loginAs('klinikleitung');
  const noted = await background(page);
  await page.reload();
  await expectUnchanged(page, noted);
});

test('[AT-M-001] Analyse und Zurück behalten Filterwerte und Fallzahl', async ({ page, loginAs }) => {
  await loginAs('klinikleitung');
  const noted = await background(page);
  await page.getByRole('button', { name: 'Kohorte analysieren' }).click();
  await page.waitForURL((url) => !url.pathname.startsWith('/cohort'));
  await page.goBack();
  await page.waitForURL((url) => url.pathname.startsWith('/cohort'));
  await expectUnchanged(page, noted);
});
