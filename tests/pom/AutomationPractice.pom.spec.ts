import { expect, test } from '@playwright/test';
import { AutomationPracticePage } from '../../pages/AutomationPracticePage';

test('POM: select a radio button', async ({ page }) => {
  const practice = new AutomationPracticePage(page);
  await practice.open();
  await practice.radio('radio2').check();
  await expect(practice.radio('radio2')).toBeChecked();
});

test('POM: search and select a country', async ({ page }) => {
  const practice = new AutomationPracticePage(page);
  await practice.open();
  await practice.countryInput().fill('can');
  await practice.countrySuggestion('Canada').click();
  await expect(practice.countryInput()).toHaveValue('Canada');
});

test('POM: select a static dropdown option', async ({ page }) => {
  const practice = new AutomationPracticePage(page);
  await practice.open();
  await practice.selectStaticOption('Option2');
  await expect(practice.staticDropdown()).toHaveValue('option2');
});

test('POM: check a checkbox', async ({ page }) => {
  const practice = new AutomationPracticePage(page);
  await practice.open();
  await practice.checkbox(2).check();
  await expect(practice.checkbox(2)).toBeChecked();
});

test('POM: open and close a child window', async ({ page }) => {
  const practice = new AutomationPracticePage(page);
  await practice.open();
  const popup = await practice.openWindow();
  await popup.close();
  expect(popup.isClosed()).toBe(true);
});
