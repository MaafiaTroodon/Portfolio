import { expect, test, type Page } from "@playwright/test";

const hidden = (page: Page) =>
  page.locator("[data-rv]").evaluateAll((all) => all.filter((e) => getComputedStyle(e).opacity === "0" || !["none", "matrix(1, 0, 0, 1, 0, 0)"].includes(getComputedStyle(e).transform)).length);

test("everything is readable without JavaScript", async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();
  await expect(page.locator("#role-portucana")).toContainText("4 months");
});

test("text appears even if the site's scripts never load", async ({ page }) => {
  await page.route("**/_next/static/chunks/**", (r) => r.abort());
  await page.goto("/");
  await expect.poll(() => hidden(page), { timeout: 9000 }).toBe(0);
});

test("a missing logo is replaced by the company name", async ({ page }) => {
  await page.route("**/logos/outlier.svg*", (r) => r.abort());
  await page.goto("/#work-experience");
  await page.locator("#role-outlier").scrollIntoViewIfNeeded();
  await expect(page.locator("article", { has: page.locator("#role-outlier") }).getByText("Outlier AI", { exact: true }).first()).toBeVisible();
  await expect(page.locator('img[alt="Outlier AI logo"]')).toHaveCount(0);
});

test("losing the 3D graphics brings the still image back", async ({ page }) => {
  await page.goto("/");
  const mark = page.locator("#home [data-mark]");
  await page.waitForTimeout(2500);
  test.skip((await mark.getAttribute("data-mark")) !== "live", "No hardware 3D here, so the still is already showing");
  await mark.locator("canvas").evaluate((c) => c.dispatchEvent(new Event("webglcontextlost")));
  await expect(mark).toHaveAttribute("data-mark", "still");
});
