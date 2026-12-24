import { test, expect, type Page } from '@playwright/test';

const scrollToStack = (page: Page) =>
  page
    .locator('.stack-well')
    .evaluate((el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }));

/** How far a piece sits above its landing spot, in whole cells. */
const cellsUp = (page: Page, type: string) =>
  page.locator(`.drop[data-piece='${type}']`).evaluate((el) => {
    const cell = el.clientWidth / 10;
    return Math.round(-new DOMMatrix(getComputedStyle(el).transform).f / cell) + 0; // + 0 turns -0 into 0
  });

test('the pieces drop in order and Epic stops above its gap', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.locator('.drop.waiting')).toHaveCount(7);

  await scrollToStack(page);
  // Oldest first: the first piece is down while the newest still waits.
  await expect(page.locator(".drop[data-piece='O']")).not.toHaveClass(/waiting/);
  await expect(page.locator(".drop[data-piece='Z']")).toHaveClass(/waiting/);

  await expect(page.locator('.drop.waiting')).toHaveCount(0);
  await expect.poll(() => cellsUp(page, 'I')).toBe(0);
  await expect.poll(() => cellsUp(page, 'Z')).toBe(6);

  // Activating the well replays it.
  await page.locator('.stack-well').click();
  await expect(page.locator('.drop.waiting')).toHaveCount(7);
  await expect(page.locator('.drop.waiting')).toHaveCount(0);
});

test('pointing at or tabbing to a milestone picks out its piece', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await scrollToStack(page);
  await expect(page.locator('.drop.waiting')).toHaveCount(0);

  const terpRater = page.locator(".stack-list li[data-piece='L']");
  await terpRater.hover();
  await expect(page.locator('.drop:not(.dim)')).toHaveAttribute('data-piece', 'L');

  await page.locator('.education h2').hover();
  await expect(page.locator('.drop.dim')).toHaveCount(0);

  await terpRater.getByRole('link').focus();
  await expect(page.locator('.drop:not(.dim)')).toHaveAttribute('data-piece', 'L');
});

test('reduced motion shows the finished stack with nothing to replay', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.drop')).toHaveCount(7);
  await expect(page.locator('.drop.waiting')).toHaveCount(0);
  await expect(page.locator('.stack-well')).toBeDisabled();
  expect(await cellsUp(page, 'Z')).toBe(6);
});

test('every milestone link leads to a real page', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page
    .locator('.stack-list a')
    .evaluateAll((links) => links.map((a) => a.getAttribute('href')!));
  expect(hrefs).toHaveLength(5);
  for (const href of hrefs) expect((await request.get(href)).status(), href).toBe(200);
});

for (const width of [320, 390, 820, 1280]) {
  test(`Home does not scroll sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(extra).toBe(0);
  });
}
