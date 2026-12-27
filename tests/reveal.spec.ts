import { expect, test, type Page } from "@playwright/test";

// Wejście elementów przy przewijaniu (scripts/reveal.js, .rise w global.css).
const revealed = ".rise, .number, .personal-photo";
const moving = ".rise, .number dd span, .personal-photo picture";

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
        .flatMap((box) => [box, ...box.querySelectorAll<HTMLElement>("dd span, picture")])
        .filter((el) => el.matches(parts!))
        .filter((el) => {
          const { opacity, transform, clipPath } = getComputedStyle(el);
          const isMoved = transform !== "none" && !new DOMMatrix(transform).isIdentity;
          return opacity !== "1" || clipPath !== "none" || isMoved;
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
        .poll(() => unfinished(page), { message: `przewinięcie ${top} px`, timeout: 5000 })
        .toEqual([]);
    }
    await expect(page.locator(".is-waiting")).toHaveCount(0);
  });

  test(`${width} px: zdjęcie składa się z kratek od dołu do góry`, async ({ page }) => {
    await open(page, width, "no-preference");
    const { paths, clipAtEnd, rows, total } = await page
      .locator(".personal-photo")
      .evaluate(async (figure) => {
        const picture = figure.querySelector("picture")!;
        const seen: string[] = [];
        figure.scrollIntoView({ block: "center", behavior: "instant" });
        const end = performance.now() + 3500;
        while (performance.now() < end) {
          if (picture.style.clipPath) seen.push(picture.style.clipPath);
          await new Promise(requestAnimationFrame);
        }
        const [columns, lines] = [picture.clientWidth / 32, picture.clientHeight / 32];
        const clip = getComputedStyle(picture).clipPath;
        return { paths: seen, clipAtEnd: clip, rows: lines, total: columns * lines };
      });
    const frames = paths.map((path) =>
      [...path.matchAll(/M\s*(\d+)[ ,]+(\d+)\s*h/g)].map(([, x, y]) => [Number(x), Number(y)]),
    );
    // Kratki tylko przybywają, leżą na siatce, a na końcu widać całe zdjęcie.
    const counts = frames.map((squares) => squares.length);
    expect(counts).toEqual([...counts].sort((a, b) => a - b));
    expect(new Set(counts).size).toBeGreaterThan(10);
    expect(frames.flat(2).every((value) => value % 32 === 0)).toBe(true);
    expect(clipAtEnd).toBe("none");
    // W połowie dół jest gęstszy niż góra, a granica jest nieregularna.
    const half = frames.find((squares) => squares.length >= total / 2)!;
    const perRow = Array.from(
      { length: rows },
      (_, row) => half.filter(([, y]) => y === row * 32).length,
    );
    expect(perRow.at(-1)).toBe(total / rows);
    expect(perRow[0]).toBeLessThan(total / rows / 2);
    expect(perRow.filter((n) => n > 0 && n < total / rows).length).toBeGreaterThan(1);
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
