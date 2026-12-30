import type { Locator, Page } from '@playwright/test';

export class PollPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto('/');
  }

  answer(id: number): Locator {
    return this.page.locator(`#pollanswers-${id}`);
  }

  async vote(): Promise<void> {
    await this.page.locator('[value="Vote"]').click();
  }

  voteError(): Locator {
    return this.page.locator('.poll-vote-error');
  }
}
