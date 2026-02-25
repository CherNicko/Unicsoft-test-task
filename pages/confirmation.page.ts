import { test, expect, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class ConfirmationPage extends BasePage {
  private readonly successHeading = this.page.getByRole("heading", {
    name: "PAYMENT SUCCESS",
  });
  private readonly successMessage = this.page.getByText(
    "Your payment was successful.",
  );
  private readonly failedHeading = this.page.getByRole("heading", {
    name: "PAYMENT FAILED",
  });
  private readonly failedMessage = this.page.getByText("Your payment failed.");

  constructor(page: Page) {
    super(page);
  }

  async verifySuccess(): Promise<void> {
    await test.step("Verify payment success", async () => {
      await expect(this.successHeading).toBeVisible();
      await expect(this.successMessage).toBeVisible();
    });
  }

  async verifyFailure(): Promise<void> {
    await test.step("Verify payment failure", async () => {
      await expect(this.failedHeading).toBeVisible();
      await expect(this.failedMessage).toBeVisible();
    });
  }

  async verifySuccessOrFailure(): Promise<void> {
    await test.step("Verify payment result (success or failure)", async () => {
      const successVisible = await this.successHeading.isVisible();
      const failureVisible = await this.failedHeading.isVisible();

      if (successVisible) {
        await expect(this.successMessage).toBeVisible();
      }

      if (failureVisible) {
        await expect(this.failedMessage).toBeVisible();
      }
    });
  }
}
