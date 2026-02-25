import { expect, test, type Page, type Locator } from "@playwright/test";
import { BasePage } from "./base.page";
import { MoisturizerIngredient } from "../enums/weather.enum";

export type SelectedMoisturizer = {
  name: string;
  price: number;
};

export class MoisturizerPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private readonly moisturizerHeading = this.page.getByRole("heading", {
    name: "Moisturizers",
  });
  private readonly productCards = this.page.locator(".text-center.col-4");

  async verifyPageLoaded(): Promise<void> {
    await expect(this.moisturizerHeading).toBeVisible();
  }

  private getCardsByIngredient(ingredient: MoisturizerIngredient): Locator {
    return this.productCards.filter({
      has: this.page.locator("p.font-weight-bold", { hasText: ingredient }),
    });
  }

  async addCheapestMoisturizerByIngredient(
    ingredient: MoisturizerIngredient,
  ): Promise<SelectedMoisturizer> {
    return test.step(`Add cheapest moisturizer with ${ingredient}`, async () => {
      await this.page.waitForLoadState("load");
      const cards = this.getCardsByIngredient(ingredient);

      const cheapest = await cards.evaluateAll(
        (elements) =>
          elements
            .map((el, index) => {
              const name = el
                .querySelector("p.font-weight-bold")!
                .textContent!.trim();
              const priceText = el.querySelectorAll("p")[1].textContent!;
              const price = Number(priceText.replace(/\D/g, ""));
              return { index, name, price };
            })
            .sort((a, b) => a.price - b.price)[0],
      );

      await this.clickOnAddButton(cards.nth(cheapest.index));

      return { name: cheapest.name, price: cheapest.price };
    });
  }

  async addCheapestAloeAndAlmondMoisturizers(): Promise<
    [SelectedMoisturizer, SelectedMoisturizer]
  > {
    const aloe = await this.addCheapestMoisturizerByIngredient(
      MoisturizerIngredient.Aloe,
    );

    const almond = await this.addCheapestMoisturizerByIngredient(
      MoisturizerIngredient.Almond,
    );

    return [aloe, almond];
  }
}
