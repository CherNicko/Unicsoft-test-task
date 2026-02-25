import { test as base } from "@playwright/test";
import { CartPage } from "../pages/cart.page";
import { HomePage } from "../pages/home.page";
import { MoisturizerPage } from "../pages/moisturizer.page";
import { SunscreenPage } from "../pages/sunscreen.page";
import { ConfirmationPage } from "../pages/confirmation.page";

type BaseFixtures = {
  homePage: HomePage;
  moisturizerPage: MoisturizerPage;
  sunscreenPage: SunscreenPage;
  cartPage: CartPage;
  confirmationPage: ConfirmationPage;
};

export const test = base.extend<BaseFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  moisturizerPage: async ({ page }, use) => {
    await use(new MoisturizerPage(page));
  },
  sunscreenPage: async ({ page }, use) => {
    await use(new SunscreenPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  confirmationPage: async ({ page }, use) => {
    await use(new ConfirmationPage(page));
  },
});
