import { expect, test } from "@playwright/test";
import { SearchPage } from "./pages/search.page";

test("home page has the expected title", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");
});

test('searching for "pliers" only shows product names containing "pliers"', async ({ page }) => {
  const searchPage = new SearchPage(page);

  await searchPage.open();
  await searchPage.searchFor("pliers");

  const matchingProducts = searchPage.productNames.filter({ hasText: /pliers/i });
  const unrelatedProducts = searchPage.productNames.filter({ hasNotText: /pliers/i });

  // Require a matching result so an empty list can't make the test pass.
  await expect(matchingProducts.first()).toBeVisible();
  // Wait for the search results to contain no unrelated product names.
  await expect(unrelatedProducts).toHaveCount(0);
});

test("invalid login is rejected with the expected message", async ({ page }) => {
  await page.goto("/auth/login");

  await page.getByRole("textbox", { name: /email address/i }).fill("invalid@example.com");
  await page.getByRole("textbox", { name: /password/i }).fill("wrong-password");
  //the login button here is a locator
  await page.getByRole("button", { name: "Login", exact: true }).click();

  await expect(page.getByText("Invalid email or password", { exact: true })).toBeVisible();
});
