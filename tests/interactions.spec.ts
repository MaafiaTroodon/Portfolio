import { expect, test } from "@playwright/test";

test("projects open and close, with links to code", async ({ page }) => {
  await page.goto("/");
  const row = page.getByRole("button", { name: /FlexBeats/ });
  await row.click();
  await expect(row).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#p-flexbeats").getByRole("link", { name: /code on GitHub/ })).toHaveAttribute("href", /FlexBeats/);
  await row.click();
  await expect(page.locator("#p-flexbeats")).toHaveCount(0);
});

test("all nine roles are listed and expand", async ({ page }) => {
  await page.goto("/#work-experience");
  await expect(page.getByTestId("role")).toHaveCount(9);
  await page.getByRole("button", { name: /Student Support Desk Technician/ }).click();
  await expect(page.locator("#r-its")).toContainText("Jira");
});

test("the leave model never deducts or refunds twice", async ({ page }) => {
  await page.goto("/experience/portucana");
  const flow = page.getByTestId("leave-flow");
  await flow.getByRole("button", { name: "Approve" }).click();
  await expect(flow).toContainText("7.5");
  await flow.getByRole("button", { name: "Approve again" }).click();
  await expect(flow).toContainText("Nothing deducted twice");
  await expect(flow).toContainText("7.5");
  await flow.getByRole("button", { name: "Cancel request" }).click();
  await expect(flow).toContainText("10.0");
  await flow.getByRole("button", { name: "Cancel again" }).click();
  await expect(flow).toContainText("Nothing refunded twice");
});

test("the chart falls back when providers go offline", async ({ page }) => {
  await page.goto("/projects/bullishai");
  const demo = page.getByTestId("fallback");
  await demo.getByRole("button", { name: /Yahoo Finance/ }).click();
  await expect(demo).toContainText("supplied by Twelve Data");
  await demo.getByRole("button", { name: "One day" }).click();
  await demo.getByRole("button", { name: /Twelve Data/ }).click();
  await expect(demo).toContainText("Every provider is down");
});

test("system maps follow the chosen route", async ({ page }) => {
  await page.goto("/projects/bullishai");
  await page.getByRole("button", { name: "Ask the AI" }).click();
  await expect(page.getByRole("img", { name: /^Ask the AI:/ })).toBeVisible();
});

test("picking two strokes changes the offer", async ({ page }) => {
  await page.goto("/m2");
  const group = page.getByRole("group", { name: "Disciplines" });
  await expect(page.getByText("Internal tools")).toBeVisible();
  await group.getByRole("button", { name: "AI" }).click();
  await expect(page.getByText("Internal tools")).toHaveCount(0);
  await expect(group.locator('[aria-pressed="true"]')).toHaveCount(2);
});

test("certificates and screenshots open full size and close with Escape", async ({ page }) => {
  await page.goto("/experience/portucana");
  await page.getByRole("button", { name: /Enlarge/ }).first().click();
  const dialog = page.locator("dialog[open]");
  await expect(dialog.getByRole("img")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog[open]")).toHaveCount(0);
  await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
});

test("Ctrl+K jumps to a page", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Control+k");
  await page.getByRole("textbox", { name: "Search the site" }).fill("bullish");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/projects\/bullishai/);
});

test("the first Tab offers a way past the menu", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeInViewport();
});

test("the 3D mark goes live, or leaves its still in place", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#home [data-mark]")).toHaveAttribute("data-mark", /live|still/);
  await expect.poll(() => page.locator('#home img[src="/brand/m2-hero.webp"]').evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(0);
});

test("moving between pages works from the case studies", async ({ page }) => {
  await page.goto("/projects/bullishai");
  await page.getByRole("link", { name: /Next case study/ }).click();
  await expect(page).toHaveURL(/experience\/portucana/);
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
});
