import { expect, test } from '../../../fixtures';
import { config } from '../../../utils';

test.describe('Set of tests to verify accessibility of pages within pre portal', () => {
  test.use({ storageState: config.portalUsers.preSuperUser.sessionFile });

  test.beforeEach(async ({ navigateToPortalHomePage }) => {
    await navigateToPortalHomePage();
  });

  test(
    'Verify accessibility on user admin page',
    {
      tag: ['@accessibility', '@crossBrowser'],
    },
    async ({ prePortalPages, axeUtils }) => {
      test.fail(true, 'raised a bug https://hmcts.atlassian.net/browse/S28-5288');
      await test.step('Navigate to user admin page', async () => {
        await prePortalPages.homePage.selectHeaderLink('User Admin');
        await prePortalPages.userAdminPage.clickManageUserAccess();
        await prePortalPages.userAdminPage.verifyUserIsOnPage();
      });
      await test.step('Check accessibility on user admin page', async () => {
        await axeUtils.audit();
      });
    },
  );
});
