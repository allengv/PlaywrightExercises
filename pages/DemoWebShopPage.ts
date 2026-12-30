import type { Locator, Page } from '@playwright/test';
import type { User } from '../Utils/FakerUtils';

export class DemoWebShopPage {
  constructor(private readonly page: Page) {}

  async openHome(): Promise<void> {
    await this.page.goto('/');
  }

  mainNavigationLink(index: number): Locator {
    return this.page.locator('.header-menu > .top-menu > li > a').nth(index);
  }

  async mainNavigationCount(): Promise<number> {
    return this.page.locator('.header-menu > .top-menu > li > a').count();
  }

  async mainNavigationHref(index: number): Promise<string | null> {
    return this.mainNavigationLink(index).getAttribute('href');
  }

  async clickMainNavigationLink(index: number): Promise<void> {
    await this.mainNavigationLink(index).click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.page.locator('.ico-login').click();
    await this.page.locator('#Email').fill(email);
    await this.page.locator('#Password').fill(password);
    await this.page.locator("[value='Log in']").click();
  }

  accountLink(): Locator {
    return this.page.locator('.header-links > ul > li > .account');
  }

  async openApparelAndShoes(): Promise<void> {
    await this.page.locator('[href="/apparel-shoes"]').first().click();
  }

  async openBlueJeans(): Promise<void> {
    await this.page.locator('[href="/blue-jeans"]').last().click();
  }

  async addBlueJeansToCart(quantity: string): Promise<void> {
    await this.page.locator('#addtocart_36_EnteredQuantity').fill(quantity);
    await this.page.locator('#add-to-cart-button-36').click();
  }

  cartNotification(): Locator {
    return this.page.locator('#bar-notification');
  }

  async openCart(): Promise<void> {
    await this.page.locator('.cart-label').first().click();
  }

  cartProductName(): Locator {
    return this.page.locator('.product-name').first();
  }

  async setCartQuantity(quantity: string): Promise<void> {
    const quantityInput = this.page.locator('.qty-input');
    if (await quantityInput.getAttribute('value') !== quantity) {
      await quantityInput.fill(quantity);
      await this.page.locator("[name='updatecart']").click();
    }
  }

  async beginCheckout(): Promise<void> {
    await this.page.locator('#termsofservice').check();
    await this.page.locator('#checkout').click();
  }

  async fillBillingAddress(user: User): Promise<void> {
    await this.page.locator('#BillingNewAddress_FirstName').fill(user.firstName);
    await this.page.locator('#BillingNewAddress_LastName').fill(user.lastName);
    await this.page.locator('#BillingNewAddress_Email').fill(user.email);
    await this.page.locator('#BillingNewAddress_CountryId').selectOption('Canada');
    await this.page.locator('#BillingNewAddress_StateProvinceId').selectOption('Ontario');
    await this.page.locator('#BillingNewAddress_City').fill('Toronto');
    await this.page.locator('#BillingNewAddress_Address1').fill('123 Main St');
    await this.page.locator('#BillingNewAddress_ZipPostalCode').fill('M1A 2B3');
    await this.page.locator('#BillingNewAddress_PhoneNumber').fill('1234567890');
  }

  async continueCheckoutSteps(count: number): Promise<void> {
    for (let index = 0; index < count; index++) {
      await this.page.locator("[value='Continue']").nth(index).click();
    }
  }

  async confirmOrder(): Promise<void> {
    await this.page.locator("[value='Confirm']").click();
  }

  orderCompleted(): Locator {
    return this.page.locator('.order-completed');
  }
}
