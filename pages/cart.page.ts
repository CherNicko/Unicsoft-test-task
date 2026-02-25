import { test, Page, expect } from "@playwright/test";
import { BasePage } from "./base.page";
import type { SelectedSunscreen } from "./sunscreen.page";
import { CartTableComponent } from "../component/cart.table.component";

export class CartPage extends BasePage {
  readonly cartTableComponent: CartTableComponent;
  private readonly cartRows = this.page.locator("tbody tr");
  private readonly cartTotal = this.page.locator("#total");
  private readonly payWithCardBtn = this.page.getByRole("button", {
    name: "Pay with Card",
  });
  private readonly stripeFrame = this.page.frameLocator(
    'iframe[name="stripe_checkout_app"]',
  );

  private readonly stripeSection = {
    emailInput: this.stripeFrame.getByRole("textbox", { name: "Email" }),
    cardNumberInput: this.stripeFrame.getByRole("textbox", {
      name: "Card number",
    }),
    expiryInput: this.stripeFrame.getByRole("textbox", { name: "MM / YY" }),
    cvcInput: this.stripeFrame.getByRole("textbox", { name: "CVC" }),
    payButton: this.stripeFrame.locator("#submitButton"),
  };

  constructor(page: Page) {
    super(page);
    this.cartTableComponent = new CartTableComponent(page);
  }

  async clickOnPayWithCard(): Promise<void> {
    await test.step('Click on "Pay with Card" button', async () => {
      await this.payWithCardBtn.click();
    });
  }

  async fillPaymentDetailsAndConfirmPayment(
    cardNumber: string,
    expiry: string,
    cvc: string,
    email: string,
  ) {
    await test.step("Fill payment details", async () => {
      await this.stripeSection.cardNumberInput.fill(cardNumber);
      await this.stripeSection.expiryInput.fill(expiry);
      await this.stripeSection.cvcInput.fill(cvc);
      await this.stripeSection.emailInput.fill(email);
      await this.stripeSection.payButton.click();
    });
  }

  async verifyCartLooksCorrect(): Promise<void> {
    await test.step("Verify shopping cart looks correct", async () => {
      await expect(this.page).toHaveURL(/\/cart/);
      const rowCount = await this.cartRows.count();
      expect(rowCount).toBeGreaterThan(0);

      let expectedTotal = 0;
      for (let index = 0; index < rowCount; index += 1) {
        const row = this.cartRows.nth(index);
        const name = (await row.locator("td").first().innerText()).trim();
        const priceText = await row.locator("td").nth(1).innerText();
        const price = Number(priceText.replace(/\D/g, ""));

        expect(name.length).toBeGreaterThan(0);
        expect(price).toBeGreaterThan(0);
        expectedTotal += price;
      }

      const totalText = await this.cartTotal.innerText();
      const actualTotal = Number(totalText.replace(/\D/g, ""));
      expect(actualTotal).toBe(expectedTotal);
    });
  }

  async submitPaymentWithStripeTestCard(email: string): Promise<void> {
    await test.step("Submit payment with Stripe test card", async () => {
      await this.clickOnPayWithCard();
      await this.fillPaymentDetailsAndConfirmPayment(
        "4242 4242 4242 4242",
        "12 / 34",
        "123",
        email,
      );
    });
  }
}
