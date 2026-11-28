import { test, expect } from '@playwright/test';

test('home page renders all primary sections and valid navigation targets', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /make it.*mean something/i })).toBeVisible();
  for (const id of ['home', 'work', 'services', 'showreel', 'process', 'studio', 'contact']) {
    await expect(page.locator(`#${id}`), `Missing navigation target #${id}`).toHaveCount(1);
  }
  await expect(page.getByRole('link', { name: /hello@map132studios.com/i })).toHaveAttribute('href', 'mailto:hello@map132studios.com');
});

test('portfolio filters show only the selected category', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'WEDDING' }).click();
  await expect(page.getByRole('heading', { name: 'Forever, In Frame' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'The Last Kingdom' })).toHaveCount(0);
});

test('before and after slider responds to keyboard input', async ({ page }) => {
  await page.goto('/');
  const slider = page.getByRole('slider', { name: /compare natural and cinematic/i });
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(slider).not.toHaveValue('52');
});

test('layout does not overflow horizontally at the target viewport', async ({ page }) => {
  await page.goto('/');
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport + 1);
});

test('mobile navigation opens and closes after a link is selected', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes('mobile'), 'Mobile-specific navigation behaviour');
  await page.goto('/');
  const toggle = page.getByRole('button', { name: /toggle navigation/i });
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Work' }).click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page).toHaveURL(/#work$/);
});
