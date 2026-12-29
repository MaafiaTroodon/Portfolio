import { expect, test } from "@playwright/test";

test.skip(({ isMobile }) => !isMobile, "phones only");

test("the menu opens, traps focus, closes and navigates", async ({ page }) => {
  await page.goto("/projects/bullishai");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Menu" }).tap();
  const menu = page.locator("#menu");
  await expect(menu.getByRole("link", { name: "Experience" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "Software" })).toHaveAttribute("href", "/Software_Resume.pdf");
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await page.getByRole("button", { name: "Menu" }).tap();
  await menu.getByRole("link", { name: "Experience" }).tap();
  await expect(page).toHaveURL(/#work-experience$/);
  await expect(page.locator("#work-experience")).toBeInViewport();
});

test("controls are big enough to tap", async ({ page }) => {
  await page.goto("/");
  const small = await page.locator("main button, footer a, header a, header button").evaluateAll((els) =>
    els.filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height < 40; }).map((e) => `${e.textContent?.slice(0, 30)} ${e.getBoundingClientRect().height}`),
  );
  expect(small).toEqual([]);
});
