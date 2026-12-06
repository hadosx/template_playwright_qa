import { Page, Locator } from "@playwright/test";

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly erroMessage: Locator;


    constructor(page: Page){ 
        this.page = page;

        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.erroMessage = page.locator('[data-test="error"]');

    }


    async navigate(){
        await this.page.goto('')
    }

    async login(username: string, password: string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();

    }

    async getErrorMessage(){
        return await this.erroMessage.textContent()
    }

}

/*

1. Page

Representa a página/aba do navegador. É através dele que controlamos o contexto geral da navegação.

Exemplos:
await this.page.goto('/login');
await this.page.reload();
await this.page.url();
*/

/*
2. Locator

Representa um elemento (ou conjunto de elementos) da interface que queremos localizar e manipular.

Exemplos:
await this.usernameInput.fill('usuario');
await this.passwordInput.fill('123456');
await this.loginButton.click();

Page

Representa a página do navegador

Localiza elementos através de métodos como
Locator

Representa os elementos encontrados


Interações

fill() · click() · check() · selectOption()
*/