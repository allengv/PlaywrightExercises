import { expect, test } from '@playwright/test';
import { getRequest } from '../../API/APIs';
import { DemoWebShopPage } from '../../pages/DemoWebShopPage';
import { FooterPage } from '../../pages/FooterPage';
import { PollPage } from '../../pages/PollPage';
import { RegistrationPage, type RegistrationField, type RegistrationFormData } from '../../pages/RegistrationPage';
import { registerTest } from '../fixtures';

const validRegistration: RegistrationFormData = {
  Gender: 'M',
  FirstName: 'Test',
  LastName: 'User',
  Email: 'test.user@example.com',
  Password: 'Testpass123',
  ConfirmPassword: 'Testpass123',
};

const validationScenarios: {
  name: string;
  field: RegistrationField;
  value: string;
  message: string;
}[] = [
  { name: 'requires first name', field: 'FirstName', value: '', message: 'First name is required.' },
  { name: 'requires last name', field: 'LastName', value: '', message: 'Last name is required.' },
  { name: 'requires email', field: 'Email', value: '', message: 'Email is required.' },
  { name: 'validates email format', field: 'Email', value: 'not-an-email', message: 'Wrong email' },
  { name: 'requires password', field: 'Password', value: '', message: 'Password is required.' },
  {
    name: 'enforces the six-character password minimum',
    field: 'Password',
    value: 'abc',
    message: 'The password should have at least 6 characters.',
  },
  {
    name: 'enforces the 999-character password maximum',
    field: 'Password',
    value: 'a'.repeat(1000),
    message: 'The password should have at least 6 characters.',
  },
  { name: 'requires password confirmation', field: 'ConfirmPassword', value: '', message: 'Password is required.' },
  {
    name: 'requires confirmation to match password',
    field: 'ConfirmPassword',
    value: 'Differentpass123',
    message: 'The password and confirmation password do not match.',
  },
];

test('POM: verify the seven main navigation links', async ({ page }) => {
  const shop = new DemoWebShopPage(page);
  await shop.openHome();
  await expect(shop.mainNavigationCount()).resolves.toBe(7);

  for (let index = 0; index < 7; index++) {
    const href = await shop.mainNavigationHref(index);
    expect(href).toBeTruthy();
    await shop.clickMainNavigationLink(index);
    await expect(page).toHaveURL(`${new URL(href!, page.url()).origin}${href}`);
  }
});

registerTest('POM: login and buy', async ({ page, registeredUser }) => {
  const shop = new DemoWebShopPage(page);
  await shop.openHome();
  await shop.login(registeredUser.email, registeredUser.password);
  await expect(shop.accountLink()).toHaveText(registeredUser.email);

  await shop.openApparelAndShoes();
  await shop.openBlueJeans();
  await shop.addBlueJeansToCart('1');
  await expect(shop.cartNotification()).toBeVisible();
  await shop.openCart();
  await expect(shop.cartProductName()).toBeVisible();
  await shop.setCartQuantity('1');
  await shop.beginCheckout();
  await shop.fillBillingAddress(registeredUser);
  await shop.continueCheckoutSteps(5);
  await shop.confirmOrder();
  await expect(shop.orderCompleted()).toBeVisible();
});

test('POM: verify registration form controls', async ({ page }) => {
  const registration = new RegistrationPage(page);
  await registration.open();

  await expect(registration.heading()).toBeVisible();
  await expect(registration.form()).toBeVisible();
  await expect(registration.verificationToken()).toHaveValue(/\S+/);
  await expect(registration.genderOption('M')).toBeVisible();
  await expect(registration.genderOption('F')).toBeVisible();
  for (const field of ['FirstName', 'LastName', 'Email', 'Password', 'ConfirmPassword'] as const) {
    await expect(registration.field(field)).toBeVisible();
  }
});

test('POM: check registration validation scenarios', async ({ page }) => {
  const registration = new RegistrationPage(page);

  for (const scenario of validationScenarios) {
    await test.step(scenario.name, async () => {
      await registration.open();
      const formData = { ...validRegistration };
      formData[scenario.field] = scenario.value;
      await registration.fill(formData);
      await registration.submit();
      await expect(registration.validationMessage(scenario.field)).toHaveText(scenario.message);
    });
  }
});

test('POM: guest cannot vote in the poll', async ({ page }) => {
  const poll = new PollPage(page);
  await poll.open();
  page.once('dialog', (dialog) => dialog.accept());
  await poll.vote();
  await poll.answer(2).check();
  await poll.vote();
  await expect(poll.voteError()).toContainText('Only registered users can vote.');
  await expect(poll.voteError()).toBeVisible();
  await expect(poll.voteError()).toBeHidden({ timeout: 10_000 });
});

test('POM: check footer link responses', async ({ page, request }) => {
  test.setTimeout(120_000);
  const footer = new FooterPage(page);
  await footer.openHome();
  const links = await footer.links();
  expect(links.length).toBeGreaterThan(0);
  await page.close();

  const failures: string[] = [];
  for (const { name, url } of links) {
    const response = await getRequest(request, url, 10_000);
    if (!response.ok()) failures.push(`${name} (${url}): HTTP ${response.status()}`);
  }
  expect(failures.length).toBeLessThan(3);
});
