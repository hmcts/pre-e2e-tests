import { Page, Locator } from '@playwright/test';
import { PrePortalBase } from '../pre-portal-base';

export class PortalUserAdminPage extends PrePortalBase {
  constructor(page: Page) {
    super(page);
  }
  public readonly $static = {
    heading: this.page.getByRole('heading', { level: 1, name: 'User Access', exact: true }),
    courtSelector: this.page.locator('#courtNameSelector'),
  } as const satisfies Record<string, Locator>;

  public async verifyUserIsOnPage(): Promise<void> {
    await this.verifyUserIsOnExpectedPage({ pageHeading: this.$static.heading, urlPath: '/user-admin/access' });
  }

  public async selectCourt(courtName: string): Promise<void> {
    await this.$static.courtSelector.selectOption({ label: courtName });
  }
  public async clickManageUserAccess(): Promise<void> {
    await this.page.getByRole('link', { name: 'Manage user access', exact: true }).click();
  }
}
