import { expect, test, type Page } from "@playwright/test";

// Cytat odsłaniany przy przewijaniu (src/components/Motto.astro).
// Ustawia środek cytatu na podanej wysokości okna (0 = góra, 1 = dół) i zwraca
// położenie gradientu: 100 = cały tekst szary, 0 = cały czarny.
const fillAt = async (page: Page, position: number) => {
  await page.locator(".motto blockquote").evaluate((el, at) => {
    const box = el.getBoundingClientRect();
    const top = window.scrollY + box.top + box.height / 2 - window.innerHeight * at;
    window.scrollTo({ top, behavior: "instant" });
  }, position);
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );
  return page
    .locator(".motto-fill")
    .evaluate((el) => parseFloat(getComputedStyle(el).backgroundPositionX));
};

test("cytat odsłania się przy przewijaniu", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  expect(await fillAt(page, 1)).toBe(100);
  const middle = await fillAt(page, 0.7);
  expect(middle).toBeGreaterThan(5);
  expect(middle).toBeLessThan(95);
  expect(await fillAt(page, 0.45)).toBe(0);
});

test("przy ograniczonym ruchu cytat jest od razu czytelny", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const fill = page.locator(".motto-fill");
  await expect(fill).toHaveCSS("background-image", "none");
  await expect(fill).not.toHaveCSS("color", "rgba(0, 0, 0, 0)");
});
