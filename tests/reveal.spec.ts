import { expect, test, type Page } from "@playwright/test";

// Wejście elementów przy przewijaniu (.rise w global.css, Numbers.astro, Personal.astro).
const animated = ".tile, .area, .principles li, .number dd span, .personal-photo img";

// Ustawia dolną krawędź elementu na dole okna; extra przewija dalej o tyle pikseli.
const bringIn = async (page: Page, selector: string, index: number, extra = 0) => {
  await page
    .locator(selector)
    .nth(index)
    .evaluate((el, more) => {
      let top = 0;
      for (let node = el as HTMLElement | null; node; node = node.offsetParent as HTMLElement)
        top += node.offsetTop;
      const bottom = top + (el as HTMLElement).offsetHeight;
      window.scrollTo({ top: bottom - window.innerHeight + more, behavior: "instant" });
    }, extra);
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );
};

const state = (page: Page, selector: string, index: number) =>
  page
    .locator(selector)
    .nth(index)
    .evaluate((el) => {
      const { opacity, transform } = getComputedStyle(el);
      const shift = transform === "none" ? 0 : new DOMMatrix(transform).m42;
      return { opacity: Number(opacity), shift: Math.round(shift * 10) / 10 };
    });

for (const width of [360, 768, 1280]) {
  test(`${width} px: element jest w pełni widoczny, zanim dojdzie do środka ekranu`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (const selector of [".number", ".tile", ".area", ".principles li"]) {
      const target = selector === ".number" ? ".number dd span" : selector;
      const count = await page.locator(selector).count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        // Dolna krawędź 42% wysokości okna (900 px) nad jego dołem.
        await bringIn(page, selector, i, 379);
        expect(await state(page, target, i), `${selector} ${i}`).toEqual({ opacity: 1, shift: 0 });
      }
    }
  });

  test(`${width} px: zdjęcie odsłania się pełnymi kratkami i stoi w miejscu`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const shifts = new Set<number>();
    for (let extra = -200; extra <= 450; extra += 10) {
      await bringIn(page, ".personal-photo", 0, extra);
      const { shift } = await state(page, ".personal-photo picture", 0);
      expect(shift % 32).toBe(0);
      expect((await state(page, ".personal-photo img", 0)).shift + shift).toBe(0);
      shifts.add(shift);
    }
    const height = await page.locator(".personal-photo").evaluate((el) => el.clientHeight);
    expect(shifts.size).toBe(height / 32);
    expect(shifts).toContain(0);
  });
}

test("elementy poniżej ekranu czekają na przewinięcie", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  expect(await state(page, ".tile", 0)).toEqual({ opacity: 0, shift: 64 });
  expect(await state(page, ".area", 0)).toEqual({ opacity: 0, shift: 48 });
});

test("przy ograniczonym ruchu wszystko jest od razu widoczne", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  for (const el of await page.locator(animated).all()) {
    await expect(el).toHaveCSS("animation-name", "none");
    await expect(el).toHaveCSS("opacity", "1");
  }
});
