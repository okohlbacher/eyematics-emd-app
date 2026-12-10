// Acceptance-defect tests AT-M-006 (acceptance/AT/AT-M-006.feature): Pfeiltasten in der Metrik-Tabliste folgen
// Auswahl und Fokus (UIR-TRAJ-001). Synthetic data only.
// Operationalisation [assessment]:
// - "selected" = aria-selected="true" on the role=tab button (data-testid metric-tab-<m>).
// - "has keyboard focus" = the tab is document.activeElement (Playwright toBeFocused).
// - "I press ArrowLeft" without a target = a key press on whatever element holds focus (page.keyboard), so the
//   step only reaches the tablist if focus followed the selection.
// - The interface is German (stored locale cleared), so the tab labels read "CRT" / "Behandlungsintervall".
import type { Page } from '@playwright/test';

import { expect, test } from '../acceptance/fixtures';

test.describe.configure({ timeout: 90_000 });

const metricTab = (page: Page, m: string) => page.getByTestId(`metric-tab-${m}`);

/** Background: logged in, Analyse → Verläufe, click "CRT". */
async function background(page: Page, loginAs: (user: string) => Promise<void>) {
  await page.goto('/login');
  await page.evaluate(() => localStorage.removeItem('emd-locale'));
  await loginAs('admin');
  await page.locator('aside nav a', { hasText: /^Analyse$/ }).click();
  await page.waitForURL((u) => u.pathname === '/analysis');
  const tab = page.locator('[role="tab"][aria-controls="analysis-tab-trajectories"]');
  await tab.click();
  await expect(tab).toHaveAttribute('aria-selected', 'true');
  const crt = metricTab(page, 'crt');
  await expect(crt).toBeVisible({ timeout: 30_000 });
  await expect(crt).toHaveText('CRT');
  await crt.click();
}

test('[AT-M-006] Klick auf CRT wählt die Metrik', async ({ page, loginAs }) => {
  await background(page, loginAs);
  await expect(page).toHaveURL(/[?&]metric=crt(&|$)/);
  await expect(metricTab(page, 'crt')).toHaveAttribute('aria-selected', 'true');
});

test('[AT-M-006] Pfeil rechts und links wechseln Auswahl und Fokus', async ({ page, loginAs }) => {
  await background(page, loginAs);
  const crt = metricTab(page, 'crt');
  const interval = metricTab(page, 'interval');
  await expect(crt).toBeFocused();

  await crt.press('ArrowRight');
  await expect(interval).toHaveText('Behandlungsintervall');
  await expect(interval).toHaveAttribute('aria-selected', 'true');
  await expect(interval, '"Behandlungsintervall" has keyboard focus').toBeFocused();
  await expect(interval).toHaveAttribute('tabindex', '0');

  await page.keyboard.press('ArrowLeft');
  await expect(crt).toHaveAttribute('aria-selected', 'true');
  await expect(crt, '"CRT" has keyboard focus').toBeFocused();
  await expect(page).toHaveURL(/[?&]metric=crt(&|$)/);
});
