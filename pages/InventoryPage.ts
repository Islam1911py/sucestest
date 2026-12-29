
import { Page, Locator } from '@playwright/test';

export class InventoryPage {

    // Locators
    readonly backpackImageLink: Locator;
    readonly addBackpackButton: Locator;
    readonly removeBackpackButton: Locator;
    readonly shoppingCartLink: Locator;
    readonly inventoryTitle: Locator;
    readonly openMenuButton: Locator;
    readonly inventorySidebarLink: Locator;
    readonly logoutSidebarLink: Locator;

    // Constructor
    constructor(private page: Page) {

        this.backpackImageLink =
            page.locator('[data-test="item-4-img-link"]');

        this.addBackpackButton =
            page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');

        this.removeBackpackButton =
            page.locator('[data-test="remove-sauce-labs-backpack"]');

        this.shoppingCartLink =
            page.locator('[data-test="shopping-cart-link"]');

        this.inventoryTitle =
            page.locator('[data-test="title"]');

        this.openMenuButton =
            page.getByRole('button', { name: 'Open Menu' });

        this.inventorySidebarLink =
            page.locator('[data-test="inventory-sidebar-link"]');

        this.logoutSidebarLink =
            page.locator('[data-test="logout-sidebar-link"]');
    }

    // Actions

    async addBackpackToCart() {
        await this.addBackpackButton.click();
    }

    async removeBackpackFromInventory() {
        await this.removeBackpackButton.click();
    }

    async openCart() {
        await this.shoppingCartLink.click();
    }
    
    async  logout() {
        await this.openMenu();
        await this.logoutSidebarLink.click();
    }

    async openMenu() {
        await this.openMenuButton.click();
    }

    async clickInventoryLink() {
        await this.inventorySidebarLink.click();
    }



}
