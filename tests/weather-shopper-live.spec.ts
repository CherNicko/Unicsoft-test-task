import { test } from "../fixtures/base.fixture";
import { generateEmail } from "../factory/generateEmail";
import { MoisturizerIngredient } from "../enums/weather.enum";

test.describe("Weather Shopper E2E Flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("Weather shopper live flow", async ({
    homePage,
    confirmationPage,
    cartPage,
  }) => {
    const email = generateEmail.build().email;
    const productPage = await homePage.navigateBasedOnTemperature();

    await productPage.clickOnAddButton();
    await productPage.verifyPageLoaded();
    await productPage.clickOnCartWhenItemAdded();
    await cartPage.clickOnPayWithCard();
    await cartPage.fillPaymentDetailsAndConfirmPayment(
      process.env.CARD_NUMBER!,
      process.env.CARD_EXPIRY!,
      process.env.CARD_CVC!,
      email,
    );
    await confirmationPage.verifySuccessOrFailure();
  });

  test("Add cheapest SPF-50 and SPF-30 sunscreens to cart", async ({
    homePage,
    sunscreenPage,
    cartPage,
  }) => {
    await homePage.clickOnTheSunscreensBtn();

    await sunscreenPage.verifyPageLoaded();

    const [spf50, spf30] = await sunscreenPage.addCheapestSpf50AndSpf30();

    await sunscreenPage.clickOnCartWhenItemAdded();
    await cartPage.cartTableComponent.expectItemWithPrice(
      "SPF-50",
      spf50.price,
    );
    await cartPage.cartTableComponent.expectItemWithPrice(
      "SPF-30",
      spf30.price,
    );
  });

  test("Add cheapest Aloe and Almond moisturizers to cart", async ({
    homePage,
    moisturizerPage,
    cartPage,
  }) => {
    await homePage.clickOnTheMoisturizersBtn();

    await moisturizerPage.verifyPageLoaded();

    const [aloe, almond] =
      await moisturizerPage.addCheapestAloeAndAlmondMoisturizers();

    await moisturizerPage.clickOnCartWhenItemAdded();
    await cartPage.cartTableComponent.expectItemWithPrice(
      MoisturizerIngredient.Aloe,
      aloe.price,
    );
    await cartPage.cartTableComponent.expectItemWithPrice(
      MoisturizerIngredient.Almond,
      almond.price,
    );
  });

  test("Verify cart and submit payment with Stripe test card", async ({
    homePage,
    cartPage,
    confirmationPage,
  }) => {
    const email = generateEmail.build().email;
    const productPage = await homePage.navigateBasedOnTemperature();

    await productPage.verifyPageLoaded();
    await productPage.clickOnAddButton();
    await productPage.clickOnCartWhenItemAdded();

    await cartPage.verifyCartLooksCorrect();
    await cartPage.submitPaymentWithStripeTestCard(email);
    await confirmationPage.verifySuccessOrFailure();
  });
});
