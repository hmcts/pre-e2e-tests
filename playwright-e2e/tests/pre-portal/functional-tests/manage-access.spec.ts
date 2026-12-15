import { expect, test } from '../../../fixtures';
import { config } from '../../../utils';

test.describe('Manage user access', () => {
  test.use({ storageState: config.portalUsers.preSuperUser.sessionFile });

  test('Verify the Manage user access page displays the court selector', { tag: ['@functional', '@regression'] }, async ({ prePortalPages }) => {
    await test.step('Navigate to Manage user access', async () => {
      await prePortalPages.homePage.goTo();
      await prePortalPages.homePage.verifyUserIsOnHomePage();
      await prePortalPages.homePage.selectHeaderLink('User Admin');
      await prePortalPages.userAdminPage.page.getByRole('link', { name: 'Manage user access', exact: true }).click();
      await prePortalPages.userAdminPage.verifyUserIsOnPage();
    });

    await test.step('Verify a court can be selected', async () => {
      await expect(prePortalPages.userAdminPage.$static.courtSelector).toBeVisible();
      await expect(prePortalPages.userAdminPage.$static.courtSelector.locator('option', { hasText: '102 Petty France' })).toHaveCount(1);
      await prePortalPages.userAdminPage.selectCourt('102 Petty France');
      await expect(prePortalPages.userAdminPage.$static.courtSelector).toHaveValue(/.+/);
    });
  });
});
