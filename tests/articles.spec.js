import { test, expect } from "@playwright/test";

const BASE = "http://localhost:5173";

test.describe("Articles page", () => {
  test("loads articles and shows modal", async ({ page }) => {
    await page.goto(`${BASE}/articles`);

    await expect(
      page.getByRole("heading", { name: "Article List" })
    ).toBeVisible();

    const cards = page.locator(".card");
    await expect(cards).toHaveCount(3);

    await expect(cards.nth(0)).toContainText(/.+/);

    await page.getByRole("button", { name: "Show more" }).click();
    await expect(cards).toHaveCount(6);

    await cards.nth(0).getByRole("button", { name: "View" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog")).toContainText(/Article Info/);

    await page.getByRole("button", { name: "Close" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("toggle 2/3 layout button switches text", async ({ page }) => {
    await page.goto(`${BASE}/articles`);

    const toggleBtn = page.getByRole("button", {
      name: /Make (big|small) cards/,
    });

    const initialText = await toggleBtn.textContent();
    await toggleBtn.click();
    const afterText = await toggleBtn.textContent();

    expect(initialText).not.toEqual(afterText);
  });
});
