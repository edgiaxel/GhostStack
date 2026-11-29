import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
/**
 * M3.6 live check against a real local Ollama model.
 * Skipped unless OLLAMA_MODEL is set. Ollama must be running with the app origin allowed:
 *   OLLAMA_ORIGINS="http://127.0.0.1:5173" ollama serve
 *   OLLAMA_MODEL=gemma3:4b GS_NO_WEBSERVER=1 npx playwright test m3-live-ollama
 * Local provider: no remote consent dialog, nothing leaves the machine.
 */
const MODEL = process.env['OLLAMA_MODEL'] ?? '';
const BASE = process.env['OLLAMA_URL'] ?? 'http://127.0.0.1:11434';
test.skip(MODEL === '', 'OLLAMA_MODEL is not set');
test.setTimeout(600_000);
const panel = (page: Page) => page.getByRole('complementary', { name: 'AI assistant' });
test('local Ollama: plan, review, approve, preview and undo', async ({ page }) => {
  await page.goto('/#/library');
  await page.getByLabel('New Stack title').fill('Local AI');
  await page.getByRole('button', { name: 'Create Stack' }).click();
  await expect(page.getByRole('navigation', { name: 'Cards' })).toBeVisible();
  await page.getByRole('menuitem', { name: 'View', exact: true }).click();
  await page.getByRole('menuitem', { name: /AI assistant/ }).click();
  const p = panel(page);
  await p.getByRole('tab', { name: 'Provider' }).click();
  await p.getByRole('combobox', { name: 'Provider' }).selectOption('ollama');
  await p.getByLabel('Base URL').fill(BASE);
  await p.getByLabel('Model').fill(MODEL);
  await p.getByRole('button', { name: 'Save settings' }).click();
  await p.getByRole('button', { name: 'Test connection' }).click();
  await expect(p.getByTestId('ai-connection')).toContainText('ready', { timeout: 30_000 });
  await p.getByRole('tab', { name: 'Assistant' }).click();
  await p
    .getByLabel('Describe the change')
    .fill('Add a card called Result with a text element that says the quiz is finished.');
  await p.getByRole('button', { name: 'Ask for a plan' }).click();
  // Local provider: the remote consent dialog must not appear.
  await expect(page.getByRole('button', { name: /^Send to / })).toHaveCount(0);
  const review = p.getByTestId('ai-review');
  await expect(review).toBeVisible({ timeout: 480_000 });
  const failures = await review.getByTestId('ai-step-failure').allTextContents();
  test.info().annotations.push({ type: 'dry-run', description: failures.join(' | ') || 'all steps apply' });
  expect(failures, 'dry-run rejections').toEqual([]);
  const cards = page.getByRole('navigation', { name: 'Cards' });
  await expect(cards.getByText(/^Cards \(1\)/)).toBeVisible();
  await review.getByRole('button', { name: 'Approve and apply' }).click();
  await expect(p.getByTestId('ai-report')).toBeVisible({ timeout: 30_000 });
  const count = await cards.getByText(/^Cards \(\d+\)/).textContent();
  expect(Number(/\((\d+)\)/.exec(count ?? '')?.[1])).toBeGreaterThan(1);
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  await expect(cards.getByText(/^Cards \(1\)/)).toBeVisible();
  await page.getByRole('button', { name: 'Redo', exact: true }).click();
  await expect(cards.getByText(count ?? '')).toBeVisible();
  await expect(page.getByRole('status').filter({ hasText: /^Saved/ })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Preview' }).click();
  await expect(page).toHaveURL(/\/preview$/);
  await expect(page.getByLabel('Application preview')).toBeVisible();
  await expect(page.getByLabel('Runtime issues')).toHaveCount(0);
});
