import { expect, Page, test, Locator } from "@playwright/test";
import { BasePage } from "./base.page";

export type SelectedSunscreen = {
  name: string;
  price: number;
};

export class SunscreenPage extends BasePage {
  private readonly sunscreenHeading: Locator;
  private readonly productCards: Locator;

  constructor(page: Page) {
    super(page);
    this.sunscreenHeading = page.getByRole("heading", { name: "Sunscreens" });
    this.productCards = page.locator(".text-center.col-4");
  }

  async verifyPageLoaded(): Promise<void> {
    await expect(this.sunscreenHeading).toBeVisible();
  }

  private getCardsBySpf(spf: 30 | 50): Locator {
    return this.productCards.filter({
      has: this.page.locator("p.font-weight-bold", { hasText: `SPF-${spf}` }),
    });
  }

  async addCheapestSunscreenBySpf(spf: 30 | 50): Promise<SelectedSunscreen> {
    return test.step(`Add cheapest SPF-${spf}`, async () => {
      await this.page.waitForLoadState("load");
      const cards = this.getCardsBySpf(spf);
      const count = await cards.count();

      let cheapest = { index: 0, name: "", price: Infinity };

      for (let i = 0; i < count; i++) {
        const card = cards.nth(i);

        const name = (
          await card.locator("p.font-weight-bold").innerText()
        ).trim();
        const priceText = await card.locator("p").nth(1).innerText();
        const price = Number(priceText.replace(/\D/g, ""));

        if (price < cheapest.price) {
          cheapest = { index: i, name, price };
        }
      }

      await this.clickOnAddButton(cards.nth(cheapest.index));

      return { name: cheapest.name, price: cheapest.price };
    });
  }

  async addCheapestSpf50AndSpf30(): Promise<
    [SelectedSunscreen, SelectedSunscreen]
  > {
    const spf50 = await this.addCheapestSunscreenBySpf(50);
    const spf30 = await this.addCheapestSunscreenBySpf(30);
    return [spf50, spf30];
  }
}
