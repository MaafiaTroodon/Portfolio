import { expect, test } from "@playwright/test";

const pages = [
  ["/", "Malhar Mahajan"],
  ["/m2", "Technology that moves businesses forward"],
  ["/about", "Things that work in the real world"],
  ["/projects/bullishai", "BullishAI"],
  ["/experience/portucana", "Time off, handled"],
] as const;

for (const [path, heading] of pages) {
  test(`${path} loads cleanly and fits the screen`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(new RegExp(heading.replace(/\s+/g, "\\s+"), "i"));

    // Nothing may be wider than the screen, even if a parent hides the excess.
    const cut = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      return [...document.querySelectorAll("main p, main h2, main h3, main button, main figure, main form")]
        .filter((e) => {
          const r = e.getBoundingClientRect();
          return r.width > 0 && r.right > w + 1 && !e.closest(".no-bar, [aria-hidden=true]");
        })
        .map((e) => e.textContent?.slice(0, 40));
    });
    expect(cut).toEqual([]);

    // Scroll through so that everything lazy loads.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 700) {
      await page.evaluate((v) => window.scrollTo({ top: v, behavior: "instant" }), y);
      await page.waitForTimeout(60);
    }
    await page.waitForLoadState("networkidle");
    const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src));
    expect(broken).toEqual([]);
    expect(errors).toEqual([]);
  });

  test(`${path} works with reduced motion`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ reducedMotion: "reduce", baseURL });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.waitForTimeout(500);
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(errors).toEqual([]);
    await context.close();
  });

  test(`${path} has its own search and share details`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`netlify\\.app${path === "/" ? "/?" : path}$`));
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{60,}/);
  });
}

test("unknown pages return a 404 with a way back", async ({ page }) => {
  const res = await page.goto("/nope");
  expect(res?.status()).toBe(404);
  await page.getByRole("link", { name: "Back to the start" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("every file and page the site links to exists", async ({ page, request }) => {
  const found = new Set<string>(["/sitemap.xml", "/robots.txt", "/icon.svg", "/opengraph-image.png", "/m2/opengraph-image.png"]);
  for (const [path] of pages) {
    await page.goto(path);
    for (const h of await page.locator('a[href^="/"]').evaluateAll((a) => a.map((x) => x.getAttribute("href")!))) found.add(h.split("#")[0] || "/");
  }
  for (const href of found) expect((await request.get(href)).status(), href).toBe(200);
  expect([...found].filter((h) => h.endsWith(".pdf")).length).toBeGreaterThanOrEqual(3);
});

test("in-page links point at sections that exist", async ({ page }) => {
  await page.goto("/");
  for (const id of ["home", "projects", "work-experience", "about", "m2", "beyond-screen", "resume", "contact"]) await expect(page.locator(`#${id}`)).toHaveCount(1);
});
