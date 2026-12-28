import { expect, test as base } from '@playwright/test';
import { fakerEN_CA as faker } from '@faker-js/faker';

const baseUrl = 'https://demowebshop.tricentis.com';

export type User = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};


export const apiTest = base.extend<{ registeredUser: User }>({
  registeredUser: async ({ request }, use) => {
    
    const user: User = {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: `api-${faker.string.uuid()}@example.com`,
      password: faker.internet.password({ length: 12 }),
    };

    const registerPage = await request.get(`${baseUrl}/register`);
    const html = await registerPage.text();
    const token = html.match(
      /name="__RequestVerificationToken"[^>]*value="([^"]+)"/i,
    )?.[1];
    if (!token) throw new Error('Anti-forgery token not found');

    const response = await request.post(`${baseUrl}/register`, {
      maxRedirects: 0,
      form: {
        __RequestVerificationToken: token,
        Gender: 'M',
        FirstName: user.firstName,
        LastName: user.lastName,
        Email: user.email,
        Password: user.password,
        ConfirmPassword: user.password,
        'register-button': 'Register',
      },
    });

    expect(response.status()).toBe(302);
    expect(response.headers().location).toBe('/registerresult/1');
    await use(user);
  },
});
