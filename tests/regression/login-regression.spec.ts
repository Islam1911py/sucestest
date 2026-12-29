
import { test, expect } from '../../fixtures/test-fixtures';
import { users } from '../../test-data/users';
import { errorMessages } from '../../test-data/error-messages';

test.describe('Login Regression Suite', () => {

    test('TC-002 - Empty Username @regression',
        async ({ loginPage, page }) => {

        await loginPage.goto();

        await loginPage.login(
            '',
            users.standard.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(errorMessages.usernameRequired);

        await expect(page).not.toHaveURL(/inventory\.html/);
    });

    test('TC-003 - Empty Password @regression',
        async ({ loginPage, page }) => {

        await loginPage.goto();

        await loginPage.login(
            users.standard.username,
            ''
        );

        await expect(loginPage.errorMessage)
            .toContainText(errorMessages.passwordRequired);

        await expect(page).not.toHaveURL(/inventory\.html/);
    });

    test('TC-004 - Both Fields Empty @regression',
        async ({ loginPage, page }) => {

        await loginPage.goto();

        await loginPage.login('', '');

        // Message precedence is not specified in the manual case
        await expect(loginPage.errorMessage).toBeVisible();

        await expect(page).not.toHaveURL(/inventory\.html/);
    });

    test('TC-005 - Invalid Username @regression',
        async ({ loginPage, page }) => {

        await loginPage.goto();

        await loginPage.login(
            users.invalidUsername.username,
            users.invalidUsername.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(errorMessages.invalidCredentials);

        await expect(page).not.toHaveURL(/inventory\.html/);
    });

    test('TC-006 - Invalid Password @regression',
        async ({ loginPage, page }) => {

        await loginPage.goto();

        await loginPage.login(
            users.invalidPassword.username,
            users.invalidPassword.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(errorMessages.invalidCredentials);

        await expect(page).not.toHaveURL(/inventory\.html/);
    });

    test('TC-007 - Invalid Credentials @regression',
        async ({ loginPage, page }) => {

        await loginPage.goto();

        await loginPage.login(
            users.invalidCredentials.username,
            users.invalidCredentials.password
        );

        await expect(loginPage.errorMessage)
            .toContainText(errorMessages.invalidCredentials);

        await expect(page).not.toHaveURL(/inventory\.html/);
    });

});
