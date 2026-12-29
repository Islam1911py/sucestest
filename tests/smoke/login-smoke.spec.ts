
import { test, expect } from '../../fixtures/test-fixtures';
import { users } from '../../test-data/users';

test('TC-001 - Successful Login @smoke @regression', 
    async ({ page, loginPage, inventoryPage }) => {

        // Open Login Page
        await loginPage.goto();

        // Login with valid credentials
        await loginPage.login(users.standard.username, users.standard.password);

        // Verify navigation to Inventory Page
        await expect(page).toHaveURL(/inventory.html/);

        // Verify Inventory Page title
        await expect(inventoryPage.inventoryTitle)
            .toHaveText('Products');

        // Verify product is displayed
        await expect(inventoryPage.backpackImageLink)
            .toBeVisible();



    }
);
