import { expect, test } from "@playwright/test";
import { SearchPage } from "./pages/search.page";

test("searching for an unlikely term shows no products", async ({ page }) => {
  const searchPage = new SearchPage(page);
  const term = "unlikely-term-xyz";

  await searchPage.open();
  await searchPage.searchFor(term);

  await expect(searchPage.searchCaption).toHaveText(`Searched for: ${term}`);
  await expect(page.getByText(`0 products found for '${term}'`, { exact: true })).toBeVisible();
  // await expect(searchPage.productNames).toHaveCount(0);
  // await expect(page.getByText("There are no products found.", { exact: true })).toBeVisible();
});
