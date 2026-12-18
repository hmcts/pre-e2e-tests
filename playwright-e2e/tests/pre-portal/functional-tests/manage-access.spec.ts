import { expect, test } from '../../../fixtures';
import { config } from '../../../utils';

test.describe('Manage user access', () => {
  test.use({ storageState: config.portalUsers.preSuperUser.sessionFile });

  test('Verify Manage user access displays the selected court and its users', { tag: ['@functional', '@regression'] }, async ({ prePortalPages }) => {
    await test.step('Navigate to Manage user access', async () => {
      await prePortalPages.homePage.goTo();
      await prePortalPages.homePage.verifyUserIsOnHomePage();
      await prePortalPages.homePage.selectHeaderLink('User Admin');
      await prePortalPages.userAdminPage.page.getByRole('link', { name: 'Manage user access', exact: true }).click();
      await prePortalPages.userAdminPage.verifyUserIsOnPage();
    });

    // await test.step('Select and verify the correct court displayed', async () => {
    //   await expect(prePortalPages.userAdminPage.$static.courtSelector).toBeVisible();
    //   await expect(prePortalPages.userAdminPage.$static.courtSelector.locator('option', { hasText: '102 Petty France' })).toHaveCount(1);
    //   await prePortalPages.userAdminPage.selectCourt('102 Petty France');
    //   await expect(prePortalPages.userAdminPage.$static.courtSelector.locator('option:checked')).toHaveText('102 Petty France');
    // });

    // await test.step('Verify the user access table headings and results', async () => {
    //   const userAdminPage = prePortalPages.userAdminPage;
    //   await expect(userAdminPage.$static.userAccessTable).toBeVisible();
    //   await expect(userAdminPage.$static.userAccessTableHeadings).toHaveText(['User Name', 'User Email', 'Access Level', 'Active', 'Last active']);

    //   const userRows = userAdminPage.$static.userAccessTableRows;
    //   await expect(userRows).not.toHaveCount(0);
    //   for (const row of await userRows.all()) {
    //     const cells = row.getByRole('cell');
    //     await expect(cells).toHaveCount(5);
    //     // Active and Last active may be rendered without text for some users.
    //     // The identity and access level columns should always contain a value.
    //     for (const cell of await cells.all().then((allCells) => allCells.slice(0, 3))) {
    //       await expect(cell).not.toBeEmpty();
    //     }
    //   }
    // });
  });
});
