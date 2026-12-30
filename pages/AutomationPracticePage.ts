import type { Locator, Page } from '@playwright/test';

export class AutomationPracticePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  }

  radio(value: string): Locator {
    return this.page.locator(`[value="${value}"]`);
  }

  countryInput(): Locator {
    return this.page.locator('.ui-autocomplete-input');
  }

  countrySuggestion(name: string): Locator {
    return this.page.getByText(name, { exact: true });
  }

  async selectStaticOption(value: string): Promise<void> {
    await this.page.locator('#dropdown-class-example').selectOption(value);
  }

  staticDropdown(): Locator {
    return this.page.locator('#dropdown-class-example');
  }

  checkbox(value: number): Locator {
    return this.page.locator(`#checkBoxOption${value}`);
  }

  async openWindow(): Promise<Page> {
    const popupPromise = this.page.waitForEvent('popup');
    await this.page.locator('#openwindow').click();
    return popupPromise;
  }
}
