import { test, expect } from "@playwright/test";

const BASE = "http://localhost:5173";

test.describe("Users page", () => {
  test("loads users and can open view modal", async ({ page }) => {
    await page.goto(`${BASE}/users`);

    await expect(
      page.getByRole("heading", { name: "Users" })
    ).toBeVisible();

    const cards = page.locator(".card");
    await expect(cards).toHaveCount(3);

    await expect(cards.nth(0)).toContainText(/Email:/);
    await expect(cards.nth(0)).toContainText(/Phone:/);

    await cards.nth(0).getByRole("button", { name: "View" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("dialog")).toContainText(/User Info/);
  });

  test("can open Add User modal", async ({ page }) => {
    await page.goto(`${BASE}/users`);

    await page.getByRole("button", { name: "Add User" }).click();
    const dialog = page.getByRole("dialog");

    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText(/Add User/);

    const inputs = dialog.locator("input");
    await expect(inputs).toHaveCount(3);
  });
});
