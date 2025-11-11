import { By, PageElement } from '@serenity-js/web';

export class LoginPage {
    static emailField = PageElement.located(By.id('email')).describedAs('email field');
    static passwordField = PageElement.located(By.id('password')).describedAs('password field');
    static loginButton = PageElement.located(By.id('submitBtn')).describedAs('login button');
    static cookieAcceptButton = PageElement.located(By.id('cookieBtn')).describedAs('cookie accept button');
    static breeezyBtn = PageElement.located(By.id('iqq2h')).describedAs('breezy close button');
}