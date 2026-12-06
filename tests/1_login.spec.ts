import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import 'dotenv/config';
let loginPage: LoginPage;

test.beforeEach(async ({page})=>{
    loginPage = new LoginPage(page);
    await loginPage.navigate();
})

test('Deve realizar o login com sucesso', async ({ page }) => {
    const username = process.env.TEST_USERNAME;
    const password = process.env.TEST_PASSWORD;

    if (!username || !password) {
        throw new Error('Credenciais não configuradas no .env');
    }
    await loginPage.login(username, password)
    await expect(page).toHaveURL(/inventory/)
    
});

test(' (Senha Inválida) - Não deve realizar o login com sucesso', async({page}) => {
    await loginPage.login('standard_user', 'senha_invalida')
    await expect(loginPage.erroMessage).toBeVisible();
    await expect(loginPage.erroMessage).toHaveText('Epic sadface: Username and password do not match any user in this service')
});

test(' (Login em Branco) - Não deve realizar o login com sucesso', async({page}) => {
    await loginPage.login('', '')
    await expect(loginPage.erroMessage).toBeVisible();
    await expect(loginPage.erroMessage).toHaveText('Epic sadface: Username is required')
});