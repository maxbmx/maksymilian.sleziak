import { expect, test, type Page } from "@playwright/test";

// Wejście elementów przy przewijaniu (scripts/reveal.js, .rise w global.css).
const revealed = ".rise, .number, .personal-photo";
const moving = ".rise, .number dd span, .personal-photo picture, .personal-photo img";

const open = async (page: Page, width: number, reducedMotion: "reduce" | "no-preference") => {
  await page.emulateMedia({ reducedMotion });
  await page.setViewportSize({ width, height: 900 });
  await page.goto("/");
};

// Elementy z choćby kawałkiem na ekranie, które nie są w pełni widoczne i na swoim miejscu.
const unfinished = (page: Page) =>
  page.evaluate(
    ([boxes, parts]) =>
      [...document.querySelectorAll<HTMLElement>(boxes!)]
        .filter((box) => {
          const { top, bottom } = box.getBoundingClientRect();
          return bottom > 0 && top < window.innerHeight;
        })
        .flatMap((box) => [box, ...box.querySelectorAll<HTMLElement>("dd span, picture, img")])
        .filter((el) => el.matches(parts!))
        .filter((el) => {
          const { opacity, transform } = getComputedStyle(el);
          return opacity !== "1" || (transform !== "none" && !new DOMMatrix(transform).isIdentity);
        })
        .map((el) => `${el.tagName}.${el.className}`),
    [revealed, moving],
  );

for (const width of [360, 768, 1280]) {
  test(`${width} px: po zatrzymaniu przewijania nic nie zostaje w połowie`, async ({ page }) => {
    test.setTimeout(90_000);
    await open(page, width, "no-preference");
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    // Krok nie jest wielokrotnością siatki, więc zatrzymania wypadają w różnych miejscach.
    for (let top = 0; top < height; top += 410) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
      await expect
        .poll(() => unfinished(page), { message: `przewinięcie ${top} px`, timeout: 3000 })
        .toEqual([]);
    }
    await expect(page.locator(".is-waiting")).toHaveCount(0);
  });

  test(`${width} px: zdjęcie odsłania się pełnymi kratkami i stoi w miejscu`, async ({ page }) => {
    await open(page, width, "no-preference");
    const frames = await page.locator(".personal-photo").evaluate(async (figure) => {
      const shift = (el: Element) => {
        const { transform } = getComputedStyle(el);
        return transform === "none" ? 0 : Math.round(new DOMMatrix(transform).m42 * 10) / 10;
      };
      const picture = figure.querySelector("picture")!;
      const img = figure.querySelector("img")!;
      const seen: [number, number][] = [];
      figure.scrollIntoView({ block: "center", behavior: "instant" });
      const end = performance.now() + 1500;
      while (performance.now() < end) {
        seen.push([shift(picture), shift(img)]);
        await new Promise(requestAnimationFrame);
      }
      return seen;
    });
    for (const [picture, img] of frames) {
      expect(picture % 32).toBe(0);
      expect(picture + img).toBe(0);
    }
    expect(new Set(frames.map(([picture]) => picture)).size).toBeGreaterThan(3);
    expect(frames.at(-1)).toEqual([0, 0]);
  });
}

test("elementy poniżej ekranu czekają, a po powrocie zostają widoczne", async ({ page }) => {
  await open(page, 1280, "no-preference");
  const area = page.locator(".area").first();
  await expect(area).toHaveCSS("opacity", "0");
  await area.evaluate((el) => el.scrollIntoView({ block: "end", behavior: "instant" }));
  await expect(area).toHaveCSS("opacity", "1");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(area).toHaveCSS("opacity", "1");
});

test("FAQ: odpowiedź rozwija się płynnie do pełnej wysokości", async ({ page }) => {
  await open(page, 1280, "no-preference");
  const item = page.locator(".faq li").first();
  await item.scrollIntoViewIfNeeded();
  await expect.poll(() => unfinished(page)).toEqual([]);
  const heights = await item.evaluate(async (el) => {
    const seen = [el.getBoundingClientRect().height];
    el.querySelector("summary")!.click();
    const end = performance.now() + 700;
    while (performance.now() < end) {
      await new Promise(requestAnimationFrame);
      seen.push(el.getBoundingClientRect().height);
    }
    return seen;
  });
  const [first, last] = [heights[0]!, heights.at(-1)!];
  expect(last).toBeGreaterThan(first);
  expect(last % 32).toBe(0);
  expect(heights.some((height) => height > first && height < last)).toBe(true);
  await expect(item.locator("p")).toBeVisible();
});

test("przy ograniczonym ruchu wszystko jest od razu widoczne", async ({ page }) => {
  await open(page, 1280, "reduce");
  await expect(page.locator(".is-waiting")).toHaveCount(0);
  for (const el of await page.locator(moving).all()) {
    await expect(el).toHaveCSS("opacity", "1");
    await expect(el).toHaveCSS("transform", "none");
  }
});

test("bez JavaScriptu wszystko jest od razu widoczne", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(".rise").first()).toHaveCSS("opacity", "1");
  await expect(page.locator(".faq li").first()).toHaveCSS("opacity", "1");
  await context.close();
});
