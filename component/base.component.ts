import { Page, Locator, test, expect } from "@playwright/test";

export abstract class BaseComponent {
  protected readonly page: Page;

  protected constructor(page: Page) {
    this.page = page;
  }
}
