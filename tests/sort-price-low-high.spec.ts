import { test, expect } from '@playwright/test';
import { SearchPage } from './pages/search.page';

test('Sort by price low to high', async ({ page }) => {
  const home = new SearchPage(page);

  await home.open();
  await home.expectProductsDisplayed();
  await home.sortByPriceLowToHigh();

  await expect
    .poll(async () => {
      const prices = await home.getProductPrices();

      return prices.length > 0 &&
        prices.every((price, index) => {
          return index === 0 || prices[index - 1] <= price;
        });
    })
    .toBe(true);
  
});
