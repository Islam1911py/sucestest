
import { test, expect } from '../../fixtures/test-fixtures';
import { users } from '../../test-data/users';
import { errorMessages } from '../../test-data/error-messages';

test.describe('Session Regression Suite', () => {

    // Manual TC-011
    test('TC-011 - Locked User Login @regression',
        async ({ loginPage, page }) => {

        await loginPage.goto();

        await loginPage.login(
            users.locked.username,
            users.locked.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(errorMessages.lockedUser);

        await expect(page).not.toHaveURL(/inventory\.html/);
    });

    // Manual TC-012
    test('TC-012 - Locked User Direct Inventory Access @regression',
        async ({ loginPage, inventoryPage, page }) => {

        await loginPage.goto();

        await loginPage.login(
            users.locked.username,
            users.locked.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(errorMessages.lockedUser);

        await page.goto('/inventory.html');

        await expect(loginPage.errorMessage)
            .toContainText(errorMessages.inventoryAccessRequiresLogin);

        await expect(inventoryPage.inventoryTitle).toBeHidden();
    });

    // Manual TC-013
    test('TC-013 - Logout from Menu @regression',
        async ({ loginPage, inventoryPage }) => {

        await loginPage.goto();

        await loginPage.login(
            users.standard.username,
            users.standard.password
        );

        await inventoryPage.logout();

        // Verify the observed post-logout Login page
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });

    // Manual TC-015
    test('TC-015 - Direct Inventory Access After Logout @regression',
        async ({ loginPage, inventoryPage, page }) => {

        await loginPage.goto();

        await loginPage.login(
            users.standard.username,
            users.standard.password
        );

        await inventoryPage.logout();

        await page.goto('/inventory.html');

        await expect(loginPage.errorMessage)
            .toContainText(errorMessages.inventoryAccessRequiresLogin);

        await expect(inventoryPage.inventoryTitle).toBeHidden();
    });

});
