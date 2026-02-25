import { Locator, Page, expect } from "@playwright/test";
import { BaseComponent } from "./base.component";

export class CartTableComponent extends BaseComponent {
  constructor(page: Page) {
    super(page);
  }
  private readonly rows = this.page.locator("tbody tr");

  async expectRowsCount(expectedCount: number): Promise<void> {
    await expect(this.rows).toHaveCount(expectedCount);
  }

  private getRowByPartialName(text: string): Locator {
    return this.rows.filter({ hasText: text }).first();
  }

  async getItemNameByRow(index: number): Promise<string> {
    return (
      await this.rows.nth(index).locator("td").first().innerText()
    ).trim();
  }

  async getItemPriceByRow(index: number): Promise<number> {
    const text = await this.rows.nth(index).locator("td").nth(1).innerText();

    return Number(text.replace(/\D/g, ""));
  }

  async getPriceByPartialName(text: string): Promise<number> {
    const row = this.getRowByPartialName(text);

    const priceText = await row.locator("td").nth(1).innerText();
    return Number(priceText.replace(/\D/g, ""));
  }

  async expectItemWithPrice(partialName: string, expectedPrice: number) {
    const price = await this.getPriceByPartialName(partialName);
    expect(price).toBe(expectedPrice);
  }
}
