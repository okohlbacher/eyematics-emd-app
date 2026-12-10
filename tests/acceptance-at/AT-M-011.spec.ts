// Acceptance-defect test AT-M-011 (acceptance/AT/AT-M-011.feature): non-numeric input in the Visus range is rejected
// with "Bitte eine Zahl eingeben." (AT-KOH-002-03). Synthetic data only.
// Operationalisation [assessment]:
// - "the Visus field Min/Max" = the first/second input of the filter group labelled "Visus (0.0 – 1.0)";
//   "the Alter field Min/Max" = the inputs with placeholder Min/Max of the group labelled "Alter (Jahre)".
// - "the message is shown at the field" = the group's validation alert (role="alert") carries the text.
// - "marked invalid" = aria-invalid="true" on the input.
// - "the displayed number of Fälle" = N of the results header "Kohorte: N Fälle" (helper cohortCount).
// - Filters are reset first, so the noted number is the unfiltered count of the session.
import type { Locator, Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';
import { cohortCount, filterGroup } from './helpers';

const visusGroup = (page: Page): Locator => filterGroup(page, 'Visus (0.0 – 1.0)');
const ageGroup = (page: Page): Locator => filterGroup(page, 'Alter (Jahre)');

let noted: number;

test.beforeEach(async ({ page, loginAs }) => {
  // Given I am logged in / And I open "Kohortenbildung"
  await loginAs('klinikleitung');
  await page.goto('/cohort');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();
  // And I note the displayed number of "Fälle"
  noted = await cohortCount(page);
});

test('[AT-M-011] Text im Visus-Feld zeigt eine Validierungsmeldung', async ({ page }) => {
  const min = visusGroup(page).locator('input').nth(0);
  // When I enter "abc" in the "Visus" field "Min"
  await min.fill('abc');
  // Then the message "Bitte eine Zahl eingeben." is shown at the "Visus" field
  await expect(visusGroup(page).getByRole('alert')).toHaveText('Bitte eine Zahl eingeben.');
  // And the "Visus" field "Min" is marked invalid
  await expect(min).toHaveAttribute('aria-invalid', 'true');
  // And the displayed number of "Fälle" equals the noted number
  expect(await cohortCount(page)).toBe(noted);
});

test('[AT-M-011] Min größer als Max bleibt abgewiesen', async ({ page }) => {
  // When I enter "80" in the "Alter" field "Min" and "70" in the "Alter" field "Max"
  await ageGroup(page).getByPlaceholder('Min').fill('80');
  await ageGroup(page).getByPlaceholder('Max').fill('70');
  // Then the message "Untergrenze darf die Obergrenze nicht überschreiten" is shown
  await expect(ageGroup(page).getByRole('alert')).toHaveText('Untergrenze darf die Obergrenze nicht überschreiten');
  // And the displayed number of "Fälle" equals the noted number
  expect(await cohortCount(page)).toBe(noted);
});
