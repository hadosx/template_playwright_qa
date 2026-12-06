import { Page, Locator } from "@playwright/test";

export class CheckoutPage{
    readonly page: Page;

    readonly firstNameInput: Locator;
    readonly LastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly buttonContinue: Locator;
    readonly subTotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;
    readonly buttonFinish: Locator;
    readonly completeMessage: Locator;

    constructor(page:Page){
        this.page = page;
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.LastNameInput = page.locator('[data-test="lastName"]')
        this.postalCodeInput = page.locator('[data-test="postalCode"]')
        this.buttonContinue = page.locator('[data-test="continue"]');
        this.subTotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.total = page.locator('[data-test="total-label"]');
        this.buttonFinish = page.locator('[data-test="finish"]');
        this.completeMessage = page.locator('[data-test="complete-header"]')
    }

    async form(firstname: string, lastname: string, postalcode: string){
        await this.firstNameInput.fill(firstname);
        await this.LastNameInput.fill(lastname);
        await this.postalCodeInput.fill(postalcode)
        await this.buttonContinue.click()
    }

    async checkoutFinish(){
        await this.buttonFinish.click()

    }
}