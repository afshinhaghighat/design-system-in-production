import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

async function openMenuIfCollapsed(page: Page) {
  const toggle = page.getByRole('button', { name: 'Open menu' });
  if (await toggle.isVisible()) await toggle.click();
}

test('books a glazing class end to end, using the product-specific glaze picker', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Book Glaze Lab' }).click();

  await expect(page.getByRole('heading', { name: 'Choose your class' })).toBeFocused();
  await expect(page.getByRole('radio', { name: /Glaze Lab/ })).toBeChecked();
  await page.getByText('Tue 15 Dec, 19:00').click();
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('Full name').fill('Mara Lind');
  await page.getByLabel('Email').fill('mara@example.com');
  await page.getByLabel('Experience').selectOption('some');
  await page.getByText('Celadon').click();
  await page.getByText('Rent an apron').click();
  await page.getByText('I accept the studio policy').click();
  await page.getByRole('button', { name: 'Review booking' }).click();

  await expect(page.getByRole('heading', { name: 'Review your booking' })).toBeVisible();
  await expect(page.getByText('Celadon')).toBeVisible();
  await expect(page.getByText('€42', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: /Confirm and pay/ }).click();
  await expect(page.getByRole('button', { name: 'Booking…' })).toHaveAttribute('aria-busy', 'true');
  await expect(page.getByRole('status')).toContainText(/Booking GLZ-\w+ confirmed/);
});

test('shows an error summary that links to each invalid field', async ({ page }) => {
  await page.goto('/#book/wheel-101');
  await page.getByText('Sat 12 Dec, 10:00').click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Review booking' }).click();

  const summary = page.getByRole('alert').filter({ hasText: 'Please fix' });
  await expect(summary).toContainText('Please fix 4 fields');
  await expect(page.getByLabel('Email')).toHaveAttribute('aria-invalid', 'true');
  await summary.getByRole('link', { name: 'Email' }).click();
  await expect(page.getByLabel('Email')).toBeFocused();
});

test('fully booked sessions cannot be chosen', async ({ page }) => {
  await page.goto('/#book/wheel-101');
  await expect(page.getByRole('radio', { name: /Sat 19 Dec/ })).toBeDisabled();
});

test('tabs filter the catalogue and support arrow keys', async ({ page }) => {
  await page.goto('/');
  const tab = page.getByRole('tab', { name: 'All classes' });
  await tab.click();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Wheel' })).toHaveAttribute('aria-selected', 'true');
  const panel = page.getByRole('tabpanel', { name: 'Wheel' });
  await expect(panel.getByRole('article')).toHaveCount(2);
});

test('the holiday firing override swaps semantic tokens only', async ({ page }) => {
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Book a class' });
  const before = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
  await openMenuIfCollapsed(page);
  await page.getByText('Holiday firing').click();
  await expect.poll(() => button.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe(before);
  const ring = await page
    .locator('.glaze-app')
    .evaluate((el) => getComputedStyle(el).getPropertyValue('--kiln-focus-ring-width').trim());
  expect(ring).toBe('3px');
});

for (const [name, url] of [
  ['catalogue', '/'],
  ['booking step 1', '/#book/glaze-lab'],
  ['catalogue in dark holiday mode', '/?mode=dark&holiday=1'],
]) {
  test(`has no axe violations: ${name}`, async ({ page }) => {
    await page.goto(url);
    await page.waitForLoadState('networkidle');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
}

test('the details form passes axe with errors showing', async ({ page }) => {
  await page.goto('/#book/glaze-lab');
  await page.getByText('Tue 15 Dec, 19:00').click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Review booking' }).click();
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});
