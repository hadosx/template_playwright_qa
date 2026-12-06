import { Page, Locator } from "@playwright/test";

export class CompraPage {
    readonly page: Page;
    readonly productSort: Locator;
    readonly addCart: Locator;
    readonly cartBadge: Locator;
    readonly cart: Locator;
    readonly buttonCheckout: Locator;

    constructor(page: Page) {
        this.page = page;

        this.productSort = page.locator('[data-test="product-sort-container"]');
        this.addCart = page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cart = page.locator('[data-test="shopping-cart-link"]');
        this.buttonCheckout = page.locator('[data-test="checkout"]');
    }

    async selectSort(sort: string){
        await this.productSort.selectOption(sort);
    }

    async addProductCart(){
        await this.addCart.click();
    }

    async openCart(){
        await this.cart.click()
    }

    async clickCheckout(){
        await this.buttonCheckout.click()
    }

}


