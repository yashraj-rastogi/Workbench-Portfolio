import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#work');
  await expect(page.locator('.drive')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
});

test('A missed drop cancels. Drive A opens the chosen disk and Escape returns focus.', async ({
  page,
}) => {
  const disk = page.locator('.disk-floor').first();
  await disk.dragTo(page.locator('.disk-floor').last());
  await expect(page.locator('.flying,.case')).toHaveCount(0);
  await disk.dragTo(page.locator('.drive'));
  await expect(page).toHaveURL(/#work\/muneemji$/);
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('button', { name: /Open MuneemJi/ }),
  ).toBeFocused();
});

test('Escape cancels an insertion. Keyboard and list navigation skip animation.', async ({
  page,
}) => {
  const rev = page.getByRole('button', { name: /Open RevGuard/ });
  await rev.click();
  await expect(page.locator('.flying')).toBeAttached();
  await page.keyboard.press('Escape');
  await expect(page.locator('.flying')).toHaveCount(0);
  await expect(page).toHaveURL(/#work$/);
  await rev.press('Enter');
  await expect(page).toHaveURL(/#work\/revguard$/);
  await page.keyboard.press('Escape');
  await page
    .getByRole('group', { name: 'Choose work layout' })
    .getByText('List')
    .click();
  await expect(page.locator('.drive')).toHaveCount(0);
  await page.getByRole('button', { name: /Open VoiceGuard/ }).click();
  await expect(page).toHaveURL(/#work\/voiceguard$/);
});

test('Reduced motion opens the project directly', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.locator('.project').first().click();
  await expect(page.locator('.flying')).toHaveCount(0);
  await expect(page.getByRole('dialog')).toBeVisible();
});

test.describe('Touch', () => {
  test.use({
    hasTouch: true,
    isMobile: true,
    viewport: { width: 375, height: 640 },
  });
  test('A tap on a lower row brings the drive into view and loads the project', async ({
    page,
  }) => {
    const disk = page.getByRole('button', { name: /Open Crisis/ });
    await disk.evaluate((el) =>
      el.scrollIntoView({ block: 'center', behavior: 'instant' }),
    );
    await expect(page.locator('.drive')).not.toBeInViewport();
    await disk.tap();
    await expect(page.locator('.drive[data-floating]')).toBeInViewport();
    await expect(page).toHaveURL(/#work\/crisis-os$/);
    await expect(
      page.getByRole('button', { name: 'Close case study' }),
    ).toBeInViewport();
  });
});
