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
  await page.getByRole('button', { name: /Open MedEasy/ }).click();
  await expect(page).toHaveURL(/#work\/medeasy$/);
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

test('Drag, nudge, expand and restore the project without losing demo state', async ({
  page,
}) => {
  await page.locator('.project').first().press('Enter');
  const win = page.getByRole('dialog');
  const bar = win.locator('.titlebar');
  await expect(bar).toBeVisible();
  await bar.hover();
  const start = await win.boundingBox();
  await page.mouse.down();
  await page.mouse.move(3000, 3000, { steps: 5 });
  await page.mouse.up();
  const moved = await win.boundingBox();
  expect(moved.x).toBeGreaterThan(start.x);
  expect(moved.x + moved.width).toBeLessThanOrEqual(1366);
  expect(moved.y + moved.height).toBeLessThanOrEqual(850);
  await expect(
    win.getByRole('button', { name: 'Close case study' }),
  ).toBeInViewport();
  const center = win.getByRole('button', { name: 'Center window' });
  await center.click();
  await center.press('ArrowLeft');
  expect((await win.boundingBox()).x).toBeCloseTo(start.x - 24, 0);
  await center.press('Home');
  expect((await win.boundingBox()).x).toBeCloseTo(start.x, 0);
  await win.locator('.demo-buttons button').first().click();
  const transaction = await win.locator('.demo').innerText();
  await win.getByRole('button', { name: 'Expand window' }).click();
  expect((await win.boundingBox()).width).toBeGreaterThan(start.width);
  await win.getByRole('button', { name: 'Restore window' }).click();
  expect(await win.locator('.demo').innerText()).toBe(transaction);
  await page.setViewportSize({ width: 375, height: 700 });
  await expect(center).toBeHidden();
  await expect(
    win.getByRole('button', { name: 'Close case study' }),
  ).toBeInViewport();
});

test('Quick find retains input focus and opens a named desk entry', async ({
  page,
}) => {
  await page.keyboard.press('Control+k');
  const input = page.getByPlaceholder('Find a project, skill or page…');
  await expect(input).toBeFocused();
  await input.fill('Planlyyy');
  await input.press('Enter');
  await expect(page).toHaveURL(/#desk$/);
  await expect(page.locator('#inspector')).toContainText('Planlyyy');
});

test('Physical keys and shortcut settings respect text editing and navigation', async ({
  page,
}) => {
  await page.goto('/');
  const keyboard = page.getByRole('group', { name: 'Keyboard shortcuts' });
  await keyboard.getByRole('link', { name: 'About' }).click();
  await expect(page).toHaveURL(/#about$/);
  await page.keyboard.press('p');
  await expect(page).toHaveURL(/#work$/);
  await page.keyboard.press('c');
  await expect(page).toHaveURL(/#contact$/);
  await page.keyboard.press('Control+k');
  const input = page.getByPlaceholder('Find a project, skill or page…');
  await input.pressSequentially('parc');
  await expect(input).toHaveValue('parc');
  await page.getByRole('checkbox', { name: 'Shortcuts' }).uncheck();
  await page.keyboard.press('Escape');
  await page.reload();
  await expect(page.locator('#contact')).toBeAttached();
  await page.keyboard.press('p');
  await expect(page).toHaveURL(/#contact$/);
});

test('Desk lamp remembers the setting, and the sticker toggles pixel shades', async ({
  page,
}) => {
  await page.goto('/');
  const lamp = page.getByRole('button', { name: 'Night mode' });
  await lamp.click();
  await expect(lamp).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(lamp).toHaveAttribute('aria-pressed', 'true');
  const sticker = page.getByRole('button', { name: 'Toggle pixel sunglasses' });
  await sticker.click();
  await expect(page.locator('.screen .shades')).toBeVisible();
  await page.getByRole('button', { name: 'Wake desktop' }).click();
  await page.getByRole('link', { name: 'Desk', exact: true }).click();
  await expect(page).toHaveURL(/#desk$/);
  await page.getByRole('button', { name: 'VoiceGuard' }).click();
  await page.getByRole('button', { name: 'Tapes' }).click();
  await expect(page.locator('#inspector')).toContainText('VoiceGuard');
  await page.locator('.switcher').getByText('List').click();
  await expect(page.locator('#inspector')).toContainText('VoiceGuard');
});

test('Header and hero controls stay separate on phones, tablets and desktops', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Night mode' }).click();
  await page.evaluate(() => document.fonts.ready);
  for (const width of [
    320, 375, 414, 760, 768, 820, 950, 1000, 1100, 1280, 1536,
  ]) {
    await page.setViewportSize({ width, height: 820 });
    const fits = await page.evaluate(() => {
      const rect = (selector) =>
        document.querySelector(selector).getBoundingClientRect();
      const nav = rect('.nav');
      return (
        document.documentElement.scrollWidth <= innerWidth &&
        nav.right <= rect('.right').left &&
        (!nav.width || nav.left >= rect('.brand').right) &&
        rect('.brand').right <= rect('.right').left &&
        rect('.hello .pill').right <= rect('.dock').left &&
        rect('.headline h1 span:last-child').right <= innerWidth
      );
    });
    expect(fits, 'Control bounds at ' + width + 'px').toBe(true);
  }
});

test('Each walkthrough reflects the demo and the selected stage', async ({
  page,
}) => {
  const dialog = page.getByRole('dialog');
  const trace = dialog.locator('.trace');
  const open = async (id) => {
    await page.goto('/#work/' + id);
    await trace.locator('summary').click();
    await expect(trace.getByRole('tab')).toHaveCount(3);
  };
  await open('muneemji');
  await dialog.getByRole('button', { name: 'Sell', exact: true }).click();
  await trace.getByRole('tab', { name: 'Balance' }).click();
  await expect(trace).toContainText('2,500 g');
  await dialog.getByRole('button', { name: 'Undo' }).click();
  await trace.getByRole('tab', { name: 'Ledger' }).click();
  await expect(trace).toContainText('Movements · 2 / Reversals · 1');
  await open('revguard');
  await dialog.getByRole('button', { name: 'Record payment' }).click();
  await dialog.getByRole('button', { name: 'Replay 10 times' }).click();
  await trace.getByRole('tab', { name: 'Event ID' }).click();
  await expect(trace).toContainText('Unique · 1 / Duplicates · 10');
  await open('crisis-os');
  await dialog.getByRole('button', { name: 'I need help' }).click();
  await trace.getByRole('tab', { name: 'Manager' }).click();
  await expect(trace).toContainText('Follow up · 204');
  await open('medeasy');
  await dialog.getByRole('button', { name: 'New chat' }).click();
  await trace.getByRole('tab', { name: 'Recall' }).click();
  await expect(trace).toContainText('No preference found');
  await dialog.getByRole('button', { name: 'Remember Hindi' }).click();
  await dialog.getByRole('button', { name: 'New chat' }).click();
  await expect(trace).toContainText('Hindi recalled');
});

test('Flip the photo both ways and download the existing PDF on a phone', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  const portrait = page.getByRole('button', { name: 'Flip profile card' });
  await portrait.click();
  await expect(portrait).toHaveAttribute('aria-pressed', 'true');
  await expect(portrait).toContainText('7.5 / 10');
  await portrait.press('Enter');
  await expect(portrait).toHaveAttribute('aria-pressed', 'false');
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: 'Download résumé PDF' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('Yashraj-Rastogi-Resume.pdf');
  expect(await download.failure()).toBeNull();
});

test('Mechanical sounds require opt-in and stop when muted', async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.pulses = 0;
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      window.pulses++;
      return start.apply(this, args);
    };
  });
  await page.goto('/');
  const sound = page.getByRole('button', { name: 'Mechanical sounds' });
  const count = () => page.evaluate(() => window.pulses);
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
  await page.locator('.desk-lamp').click();
  expect(await count()).toBe(0);
  await sound.click();
  await expect.poll(count).toBeGreaterThan(0);
  const switches = await count();
  await page.locator('.desk-lamp').click();
  expect(await count()).toBeGreaterThan(switches);
  const beforeDisk = await count();
  await page.locator('.project').first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(await count()).toBeGreaterThan(beforeDisk);
  await page.keyboard.press('Escape');
  await sound.click();
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
  const muted = await count();
  await page.locator('.desk-lamp').click();
  expect(await count()).toEqual(muted);
});

test('Scroll scenes follow the viewport and honor reduced motion', async ({
  page,
}) => {
  await page.goto('/');
  const headline = page.locator('.headline');
  const heading = page.locator('.section-head h2');
  await expect(heading).toHaveCSS('animation-name', 'uncover');
  await expect(headline).toHaveCSS('opacity', '1');
  await page.evaluate(() => window.scrollTo({ top: 160, behavior: 'instant' }));
  await expect
    .poll(() => headline.evaluate((el) => Number(getComputedStyle(el).opacity)))
    .toBeLessThan(1);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(headline).toHaveCSS('opacity', '1');
  await expect(heading).toHaveCSS('animation-name', 'none');
  await expect(heading).toHaveCSS('clip-path', 'none');
});

test('Terminal history, project navigation and GitHub fallback', async ({
  page,
}) => {
  await page.goto('/#terminal');
  const input = page.getByLabel('Terminal command');
  await input.fill('skills');
  await input.press('Enter');
  await expect(page.locator('.transcript')).toContainText('React');
  await input.press('ArrowUp');
  await expect(input).toHaveValue('skills');
  const refresh = page.getByLabel('Refresh commits');
  await page.route('https://api.github.com/**', (r) =>
    r.fulfill({
      json: [
        {
          sha: 'a'.repeat(40),
          commit: { author: { date: '2026-12-28T03:00:00Z' } },
        },
      ],
    }),
  );
  await refresh.click();
  await expect(page.locator('.activity')).toContainText('Latest by Yashraj');
  await page.route('https://api.github.com/**', (r) => r.abort());
  await refresh.click();
  await expect(page.locator('.activity')).toContainText('last known');
  await expect(page.locator('.activity a').first()).toContainText('aaaaaaa');
  await page.locator('.command-row').getByText('projects').click();
  await page
    .locator('.transcript')
    .getByText(/MuneemJi/)
    .click();
  await expect(page.locator('.system-flow li')).toHaveCount(3);
  await page.locator('.tour-buttons').getByText('Reorder').click();
  await expect(page.locator('.product-view')).toContainText('low-stock');
});

test('Recruiter view, trophy details and combined filters', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByText('Recruiter view', { exact: true }).click();
  await expect(page.locator('.brief article')).toHaveCount(4);
  await page.setViewportSize({ width: 320, height: 740 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page.getByText('Explore all credentials', { exact: false }).click();
  await page.getByRole('button', { name: /Inspect India AI/ }).click();
  await expect(page.locator('.plaque')).toContainText('top 2%');
  await page.locator('.awards summary').click();
  await page.locator('.filters').getByText('Certificates').click();
  await expect(page.locator('.sheets a')).toHaveCount(4);
  await page.getByLabel('Search credentials').fill('Java');
  await expect(page.locator('.sheets a')).toHaveCount(1);
});
test('Secret terminal palette and four playable sample clips', async ({
  page,
}) => {
  await page.goto('/#terminal');
  const input = page.getByLabel('Terminal command');
  for (const cmd of ['chai', 'amber', 'green']) {
    await input.fill(cmd);
    await input.press('Enter');
    await expect(page.locator('.transcript')).not.toContainText(
      'Unknown command',
    );
    await expect(page.locator('.phosphor[data-amber]')).toHaveCount(
      cmd === 'amber' ? 1 : 0,
    );
  }
  for (const id of ['muneemji', 'revguard', 'crisis-os', 'medeasy']) {
    await page.goto('/#work/' + id);
    await page.locator('.reel summary').click();
    const video = page.locator('video');
    await video.evaluate((el) => el.play());
    await expect
      .poll(() => video.evaluate((el) => el.currentTime))
      .toBeGreaterThan(0);
    await page.locator('.reel summary').click();
    await expect.poll(() => video.evaluate((el) => el.paused)).toBeTruthy();
  }
});
test('Contact draft is explicit and the physics bundle waits for Playground', async ({
  page,
}) => {
  await page.goto('/');
  const physics = () =>
    page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .some((e) => e.name.includes('/sandbox-')),
    );
  expect(await physics()).toBe(false);
  await page.locator('.composer summary').click();
  await expect(page.locator('.composer')).toContainText('Open email draft');
  await page.getByLabel('Your name').fill('Visitor');
  await page
    .getByLabel('Email address', { exact: true })
    .fill('visitor@example.org');
  await page.getByLabel('Message', { exact: true }).fill('   ');
  await page.getByText('Open email draft', { exact: true }).click();
  await expect(page.locator('.composer [role=status]')).toContainText(
    'Check your name',
  );
  await page.locator('#playground').scrollIntoViewIfNeeded();
  await expect(page.locator('.sandbox')).toBeVisible();
  expect(await physics()).toBe(true);
});

test('Recruiter landing page works without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto('/recruiter/');
    await expect(page.locator('.brief article')).toHaveCount(4);
    await expect(page.getByText('MedEasy ↗')).toBeVisible();
    const resume = await page
      .getByText('Download résumé')
      .evaluate((a) => a.href);
    expect(new URL(resume).pathname).toBe('/Yashraj-Rastogi-Resume.pdf');
    await page.getByText('MedEasy ↗').click();
    await expect(page).toHaveURL(/\/#work\/medeasy$/);
  } finally {
    await page.close();
  }
});

test('Crisis OS uses the new app and full hotel drill walkthrough', async ({
  page,
}) => {
  await page.goto('/#work/crisis-os');
  const url = 'https://crisis-os-eight.vercel.app/';
  await expect(page.locator('.code-links a').first()).toHaveAttribute(
    'href',
    url,
  );
  await page.locator('.reel summary').click();
  const video = page.locator('.reel video');
  await expect(video).toHaveAttribute('poster', 'assets/crisis-os.webp');
  await video.evaluate((v) => v.play());
  await expect
    .poll(() => video.evaluate((v) => Math.round(v.duration)))
    .toBe(60);
  await expect(page.locator('.reel a')).toHaveAttribute(
    'href',
    'assets/crisis-os.mp4',
  );
  await page.goto('/recruiter/');
  await expect(
    page
      .locator('article')
      .filter({ hasText: 'Crisis OS' })
      .getByText('Demo ↗'),
  ).toHaveAttribute('href', url);
});
