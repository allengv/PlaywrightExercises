import type { Locator, Page } from '@playwright/test';

export type RegistrationFormData = {
  Gender: 'M' | 'F';
  FirstName: string;
  LastName: string;
  Email: string;
  Password: string;
  ConfirmPassword: string;
};

export type RegistrationField =
  | 'FirstName'
  | 'LastName'
  | 'Email'
  | 'Password'
  | 'ConfirmPassword';

export class RegistrationPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/register');
  }

  heading(): Locator {
    return this.page.getByRole('heading', { name: 'Register' });
  }

  form(): Locator {
    return this.page.locator('form[action="/register"][method="post"]');
  }

  verificationToken(): Locator {
    return this.page.locator('input[name="__RequestVerificationToken"]');
  }

  genderOption(gender: RegistrationFormData['Gender']): Locator {
    return this.page.locator(gender === 'M' ? '#gender-male' : '#gender-female');
  }

  field(name: RegistrationField): Locator {
    return this.page.locator(`#${name}`);
  }

  async fill(formData: RegistrationFormData): Promise<void> {
    await this.genderOption(formData.Gender).check();
    await this.field('FirstName').fill(formData.FirstName);
    await this.field('LastName').fill(formData.LastName);
    await this.field('Email').fill(formData.Email);
    await this.field('Password').fill(formData.Password);
    await this.field('ConfirmPassword').fill(formData.ConfirmPassword);
  }

  async submit(): Promise<void> {
    await this.page.locator('#register-button').click();
  }

  validationMessage(field: RegistrationField): Locator {
    return this.page.locator(`[data-valmsg-for="${field}"]`);
  }
}
