import { test, expect } from '@playwright/test';
import { CompraPage} from '../pages/CompraPage'
import { LoginPage } from '../pages/LoginPage';
import { CheckoutPage} from '../pages/CheckoutPage'
import 'dotenv/config';

let compraPage: CompraPage;
let loginPage: LoginPage;
let checkoutPage: CheckoutPage;
test.beforeEach(async ({page})=>{
    loginPage = new LoginPage(page);
    await loginPage.navigate();

    const username = process.env.TEST_USERNAME;
    const password = process.env.TEST_PASSWORD;

    if (!username || !password) {
        throw new Error('Credenciais não configuradas no .env');
    }
    await loginPage.login(username, password)
    await expect(page).toHaveURL(/inventory/)
})

test('Deve realizar a compra com sucesso', async ({ page }) => {
    compraPage = new CompraPage(page);
    checkoutPage = new CheckoutPage(page);
    const firstName = process.env.TEST_FIRSTNAME;
    const lastName = process.env.TEST_LASTNAME;

    if (!firstName || !lastName) {
        throw new Error('Credenciais não configuradas no .env');
    }

    await compraPage.selectSort('lohi')
    await compraPage.addProductCart()
    await expect(compraPage.cartBadge).toHaveText('1')

    await compraPage.openCart()
    await compraPage.clickCheckout()

    await checkoutPage.form(firstName, lastName, '33101')

    await expect(checkoutPage.subTotal).toHaveText('Item total: $7.99')
    await expect(checkoutPage.tax).toHaveText('Tax: $0.64')
    await expect(checkoutPage.total).toHaveText('Total: $8.63')

    await checkoutPage.checkoutFinish()
    await expect(checkoutPage.completeMessage).toHaveText('Thank you for your order!')
});