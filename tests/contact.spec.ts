import { expect, test, type Page } from "@playwright/test";

// The API is always mocked or given invalid input here, so no test ever sends a real message.
async function fill(page: Page) {
  await page.getByLabel("Name", { exact: true }).fill("Test Person");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page.getByLabel("Message", { exact: true }).fill("This is only a test.");
}

test("sends the form and confirms", async ({ page }) => {
  let body: Record<string, string> = {};
  await page.route("**/api/contact", async (r) => {
    body = r.request().postDataJSON();
    await r.fulfill({ json: { ok: true } });
  });
  await page.goto("/#contact");
  await fill(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Message sent.")).toBeVisible();
  expect(body).toMatchObject({ name: "Test Person", email: "test@example.com", subject: "Job opportunity" });
});

test("keeps the message when sending fails", async ({ page }) => {
  await page.route("**/api/contact", (r) => r.fulfill({ status: 500, json: { ok: false } }));
  await page.goto("/#contact");
  await fill(page);
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("That didn’t send.")).toBeVisible();
  await expect(page.getByLabel("Message", { exact: true })).toHaveValue("This is only a test.");
});

test("explains missing fields", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Name must be at least 2 characters")).toBeVisible();
  await expect(page.getByLabel("Name", { exact: true })).toHaveAttribute("aria-invalid", "true");
});

test("Start a project chooses the M² topic", async ({ page }) => {
  await page.goto("/m2");
  await page.getByRole("link", { name: "Tell me about it" }).click();
  await expect(page.getByRole("radio", { name: "M² project" })).toBeChecked();
  await expect(page.getByLabel("Subject")).toHaveValue("M² project");
  await expect(page.locator("#contact")).toBeInViewport();
});

test("the API rejects bad input and ignores bots", async ({ request }) => {
  expect((await request.post("/api/contact", { data: { name: "x" } })).status()).toBe(400);
  const bot = await request.post("/api/contact", { data: { name: "Bot", email: "bot@example.com", subject: "Spam", message: "Spam here", honeypot: "filled" } });
  expect(await bot.json()).toEqual({ ok: true });
});
