
import { Page, Locator } from '@playwright/test';

export class InventoryPage {

    // Locators
    readonly backpackImageLink: Locator;
    readonly inventoryTitle: Locator;
    readonly openMenuButton: Locator;
    readonly logoutSidebarLink: Locator;

    constructor(page: Page) {

        this.backpackImageLink =
            page.locator('[data-test="item-4-img-link"]');

        this.inventoryTitle =
            page.locator('[data-test="title"]');

        this.openMenuButton =
            page.getByRole('button', { name: 'Open Menu' });

        this.logoutSidebarLink =
            page.locator('[data-test="logout-sidebar-link"]');
    }

    // Actions
    async openMenu() {
        await this.openMenuButton.click();
    }

    async logout() {
        await this.openMenu();
        await this.logoutSidebarLink.click();
    }
}
