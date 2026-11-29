import { expect, test } from '@playwright/test';
/**
 * M4 smoke test for a deployed build. Skipped unless GS_DEPLOY_URL is set:
 *   GS_DEPLOY_URL=https://ghoststack-tau.vercel.app GS_NO_WEBSERVER=1 npx playwright test deployed-smoke
 */
const URL = process.env['GS_DEPLOY_URL'] ?? '';
test.skip(URL === '', 'GS_DEPLOY_URL is not set');
test.use({ baseURL: URL });
test('deployed build: template, preview, reload persistence, web export', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/#/library');
  await page.getByRole('button', { name: 'Branching quiz' }).click();
  const nav = page.getByRole('navigation', { name: 'Cards' });
  await expect(nav).toContainText('Cards (4)');
  await expect(page.getByRole('status').filter({ hasText: /^Saved/ })).toBeVisible({ timeout: 15_000 });
  await page.reload();
  await expect(nav).toContainText('Cards (4)');
  await page.getByRole('button', { name: 'Preview' }).click();
  const host = page.getByLabel('Application preview');
  await host.getByRole('button', { name: 'Begin' }).click();
  await host.getByRole('button', { name: 'Paris' }).click();
  await expect(host.getByText('Correct. Paris is the capital.')).toBeVisible();
  await page.getByRole('link', { name: 'Back to editor' }).click();
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export web app' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/\.zip$/);
  expect(errors).toEqual([]);
});
