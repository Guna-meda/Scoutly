import { expect, test } from '@playwright/test';

test('every try button goes to the waitlist form', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  for (const link of await page.getByRole('link', { name: 'Join the waitlist' }).all()) {
    await expect(link).toHaveAttribute('href', /#join$/);
  }
  await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: /launching soon/i })).toBeVisible();
  await page.locator('#site-header').getByRole('link', { name: 'Join the waitlist' }).click();
  await expect(page).toHaveURL(/#join$/);
  await expect(page.locator('#join input[name="email"]')).toBeVisible();
});

test('the 404 page also points to the waitlist', async ({ page }) => {
  await page.goto('/nope');
  await expect(
    page.locator('main').getByRole('link', { name: 'Join the waitlist' }),
  ).toHaveAttribute('href', '/#join');
});

test('joining sends the email and consent to /api/waitlist and shows the thank-you', async ({
  page,
}) => {
  let body: unknown;
  await page.route('**/api/waitlist', async (route) => {
    body = route.request().postDataJSON();
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.goto('/');
  const form = page.locator('#join form');
  await form.locator('input[name="email"]').fill('Person@Example.com');
  await form.locator('input[name="consent"]').check();
  await form.getByRole('button', { name: 'Join the waitlist' }).click();
  await expect(page.locator('#join .form-status')).toContainText("You're on the list");
  expect(body).toMatchObject({ email: 'Person@Example.com', consent: true });
});

test('a server error is shown, not a fake success', async ({ page }) => {
  await page.route('**/api/waitlist', (route) => route.fulfill({ status: 500, body: '{}' }));
  await page.goto('/');
  const form = page.locator('#join form');
  await form.locator('input[name="email"]').fill('a@b.co');
  await form.locator('input[name="consent"]').check();
  await form.getByRole('button', { name: 'Join the waitlist' }).click();
  await expect(page.locator('#join .form-status')).toContainText("didn't work");
});
