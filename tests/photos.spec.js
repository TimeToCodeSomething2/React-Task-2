import { test, expect } from "@playwright/test";

const BASE = "http://localhost:5173";

test.describe("Photos page", () => {
  test("loads photos and shows images", async ({ page }) => {
    await page.goto(`${BASE}/photos`);

    await expect(
      page.getByRole("heading", { name: "Photos" })
    ).toBeVisible();

    const cards = page.locator(".card");
    await expect(cards).toHaveCount(3);

    const firstImg = cards.nth(0).locator("img");
    await expect(firstImg).toBeVisible();
  });

  test("view photo opens modal with image", async ({ page }) => {
    await page.goto(`${BASE}/photos`);

    const firstCard = page.locator(".card").nth(0);
    await firstCard.getByRole("button", { name: "View" }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("img")).toBeVisible();
  });
});
