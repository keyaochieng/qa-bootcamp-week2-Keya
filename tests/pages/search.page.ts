import { Locator, Page, expect } from "@playwright/test";

export class SearchPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productNames: Locator;
  readonly sortSelect: Locator;
  readonly productPrices: Locator;
  readonly searchCaption: Locator;
  readonly priceLowToHighOption: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.searchCaption = page.locator('[data-test="search-caption"]');
    this.productNames = page.locator('[data-test="product-name"]');
    this.sortSelect = page.locator('[data-test="sort"]');
    this.productPrices = page.locator('[data-test="product-price"]');
    this.priceLowToHighOption = page.getByText('Price (Low - High)', {
    exact: true,});

  }

  async open() {
    await this.page.goto("/");
  }

  async searchFor(term: string) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  async sortBy(option: string) {
    await this.sortSelect.selectOption({ label: option });
  }

  async prices(): Promise<number[]> {
    const texts = await this.productPrices.allTextContents();
    return texts.map((text) => Number(text.replace(/[^0-9.]/g, "")));
  }

  async expectProductsDisplayed() {
    await expect(this.productPrices.first()).toBeVisible();
  }

  async getProductPrices(): Promise<number[]> {
  const texts = await this.productPrices.allTextContents();

  return texts.map((text) => {
    const value = Number(text.replace(/[^0-9.]/g, ""));

    if (Number.isNaN(value)) {
      throw new Error(`Could not parse product price: "${text}"`);
    }

    return value;
  });
  }


  async sortByPriceLowToHigh() {
  await this.sortSelect.selectOption({ label: 'Price (Low - High)' });

  }

  getProductsNotMatching(term: string): Locator {
    return this.productNames.filter({
      hasNotText: term,
    });
  }

}
