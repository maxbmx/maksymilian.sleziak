import { expect, test, type Page } from "@playwright/test";

// Linie na siatce za kursorem i fala po kliknięciu (src/scripts/trails.js).
const move = async (page: Page) => {
  await page.mouse.move(300, 500);
  await page.waitForTimeout(100);
  await page.mouse.move(500, 600);
};

const isPainted = (page: Page) =>
  page.locator("canvas.grid-trails").evaluate((el) => {
    const canvas = el as HTMLCanvasElement;
    const data = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height).data;
    return data.some((value) => value > 0);
  });

test("ruch myszy rysuje linie, które potem gasną", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await expect(page.locator("canvas.grid-trails")).toHaveCount(0);
  await move(page);
  await expect.poll(() => isPainted(page)).toBe(true);
  await expect.poll(() => isPainted(page), { timeout: 8000 }).toBe(false);
});

test("kliknięcie puszcza falę po siatce, dotyk też", async ({ browser }) => {
  const context = await browser.newContext({
    hasTouch: true,
    reducedMotion: "no-preference",
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/");
  await page.touchscreen.tap(200, 300);
  await expect.poll(() => isPainted(page)).toBe(true);
  await expect.poll(() => isPainted(page), { timeout: 8000 }).toBe(false);
  await context.close();
});

test("ograniczony ruch wyłącza linie i falę", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await move(page);
  await page.mouse.click(500, 600);
  await expect(page.locator("canvas.grid-trails")).toHaveCount(0);
});
