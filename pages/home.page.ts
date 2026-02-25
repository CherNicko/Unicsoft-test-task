import { test, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { MoisturizerPage } from "./moisturizer.page";
import { SunscreenPage } from "./sunscreen.page";

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
  private readonly weatherSection = this.page.locator("#temperature");
  private readonly buySunscreensBtn = this.page.getByRole("button", {
    name: "Buy sunscreens",
  });
  private readonly buyMoisturizersBtn = this.page.getByRole("button", {
    name: "Buy moisturizers",
  });

  async getTemperature(): Promise<number> {
    return await test.step("Get temperature", async () => {
      const text = await this.weatherSection.innerText();
      return parseInt(text.replace(/[^\d]/g, ""), 10);
    });
  }

  async clickOnTheSunscreensBtn(): Promise<void> {
    await test.step(`Click on the "Buy Sunscreens" button`, async () => {
      await this.buySunscreensBtn.click();
    });
  }

  async clickOnTheMoisturizersBtn(): Promise<void> {
    await test.step(`Click on the "Buy Moisturizers" button`, async () => {
      await this.buyMoisturizersBtn.click();
    });
  }

  async navigateBasedOnTemperature(): Promise<MoisturizerPage | SunscreenPage> {
    return await test.step("Navigate based on temperature", async () => {
      const temp = await this.getTemperature();

      return temp < 19
        ? (await this.clickOnTheMoisturizersBtn(),
          new MoisturizerPage(this.page))
        : (await this.clickOnTheSunscreensBtn(), new SunscreenPage(this.page));
    });
  }
}
