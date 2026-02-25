import { Page, Locator, test, expect } from "@playwright/test";

export abstract class BasePage {
  protected readonly page: Page;
  protected readonly cartBtn: Locator;
  protected readonly cartCounter: Locator;
  protected readonly addBtn: Locator;

  protected constructor(page: Page) {
    this.page = page;
    this.cartBtn = this.page.getByRole("button", { name: /Cart/ });
    this.cartCounter = this.page.locator("#cart");
    this.addBtn = this.page.getByRole("button", { name: "Add" });
  }

  async clickOnCartWhenItemAdded(): Promise<void> {
    await test.step("Wait for cart to update and click Cart button", async () => {
      await this.cartBtn.click();
    });
  }

  async clickOnAddButton(scope?: Locator): Promise<void> {
    await test.step("Click on Add button", async () => {
      const context = scope ?? this.page;
      await context.getByRole("button", { name: "Add" }).click();
    });
  }
}
