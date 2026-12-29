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

test("all nine roles are open, with dates and time worked", async ({ page }) => {
  await page.goto("/#work-experience");
  await expect(page.getByTestId("role")).toHaveCount(9);
  await expect(page.locator("#role-its")).toContainText("Jira");
  await expect(page.locator("#role-portucana")).toContainText("4 months");
  await expect(page.locator("#role-classroom")).toContainText("8 months");
});

test("the timeline names a role, its dates and how long it lasted", async ({ page }) => {
  await page.goto("/#work-experience");
  const stop = page.getByRole("button", { name: /Systems & Data Analyst Co-op, / });
  await stop.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(stop).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Enter");
  await expect(page.locator("#role-portucana")).toBeInViewport();
});

test("every logo loads", async ({ page }) => {
  await page.goto("/#work-experience");
  await page.getByRole("button", { name: /Where I learned to work with people/ }).click();
  await expect(page.locator("#earlier li")).toHaveCount(4);
  const srcs = await page.locator('img[alt$=" logo"]').evaluateAll((all) => [...new Set(all.map((i) => (i as HTMLImageElement).src))]);
  expect(srcs.length).toBeGreaterThanOrEqual(11);
  for (const src of srcs) expect((await page.request.get(src)).status(), src).toBe(200);
});

test("choosing a resume brings it forward and points the download at it", async ({ page }) => {
  await page.goto("/#resume");
  const box = page.locator("#resume");
  await expect(box.getByRole("img", { name: /Software resume/ })).toBeVisible();
  await box.getByRole("button", { name: /Data analyst/ }).click();
  await expect(box.getByRole("img", { name: /Data analyst resume/ })).toBeVisible();
  const href = await box.getByRole("link", { name: /Download PDF/ }).getAttribute("href");
  expect(href).toContain("Data_Analyst");
  expect((await page.request.get(href!)).status()).toBe(200);
});

test("the leave model books days and never deducts or refunds twice", async ({ page }) => {
  await page.goto("/experience/portucana");
  const flow = page.getByTestId("leave-flow");
  const left = flow.getByTestId("balance-vacation");
  await flow.getByRole("button", { name: "Request 2.5 days" }).click();
  await expect(left).toContainText("10.0");
  await flow.getByRole("button", { name: "Be the manager" }).click();
  await flow.getByRole("button", { name: "Approve" }).click();
  await expect(left).toContainText("7.5");
  await flow.getByRole("button", { name: "Approve again" }).click();
  await expect(flow).toContainText("Nothing deducted twice");
  await expect(left).toContainText("7.5");
  await flow.getByRole("button", { name: "Cancel Tue 16" }).click();
  await expect(left).toContainText("8.5");
  await flow.getByRole("button", { name: "Cancel all" }).click();
  await expect(left).toContainText("10.0");
  await flow.getByRole("button", { name: "Cancel again" }).click();
  await expect(flow).toContainText("Nothing refunded twice");
  await expect(left).toContainText("10.0");
});

test("the leave model refuses more days than are left", async ({ page }) => {
  await page.goto("/experience/portucana");
  const flow = page.getByTestId("leave-flow");
  await flow.getByRole("button", { name: "Sick", exact: true }).click();
  for (const d of [1, 2, 3]) await flow.getByRole("button", { name: new RegExp(`June ${d}$`) }).click();
  await flow.getByRole("button", { name: "Only 5 days left" }).click();
  await expect(flow).toContainText("Not enough sick time");
  await expect(flow).toContainText("Your requests will appear here");
});

test("the chart moves to the next provider, and recovers", async ({ page }) => {
  await page.goto("/projects/bullishai");
  const demo = page.getByTestId("fallback");
  await expect(demo).toContainText("Supplied by Yahoo Finance");
  await demo.getByRole("button", { name: "Turn off Tiingo" }).click();
  await expect(demo).toContainText("doesn’t need it yet");
  await demo.getByRole("button", { name: "Break Yahoo Finance" }).click();
  await expect(demo).toContainText("Supplied by Twelve Data");
  await demo.getByRole("button", { name: "One day" }).click();
  await demo.getByRole("button", { name: "Break Twelve Data" }).click();
  await expect(demo).toContainText("Every provider is down");
  await demo.getByRole("button", { name: "Bring them all back" }).click();
  await expect(demo).toContainText("Supplied by Yahoo Finance");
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

test("the game is easy to find in the Portucana case study", async ({ page }) => {
  await page.goto("/experience/portucana");
  await expect(page.getByTestId("leave-flow")).toHaveCount(1);
  await page.getByRole("link", { name: "Play with it" }).click();
  await expect(page.locator("#play").getByRole("button", { name: "Request 2.5 days" })).toBeInViewport({ timeout: 8000 });
});
