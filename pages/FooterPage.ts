import type { Page } from '@playwright/test';

export type FooterLink = {
  name: string;
  url: string;
};

export class FooterPage {
  constructor(private readonly page: Page) {}

  async openHome(): Promise<void> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
  }

  links(): Promise<FooterLink[]> {
    return this.page.locator('.footer a[href]').evaluateAll((anchors) =>
      anchors.map((anchor) => ({
        name: anchor.textContent?.trim() || 'Unnamed link',
        url: (anchor as HTMLAnchorElement).href,
      })),
    );
  }
}
