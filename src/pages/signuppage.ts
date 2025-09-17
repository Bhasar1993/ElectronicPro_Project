import { Page } from "playwright";
export class SignUnpage {

    private page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async enterUserName(name: string) {
        await this.page.locator('#name').fill(name);
    }

    async enterEmail(email: string) {
        await this.page.locator('#login').fill(email);
    }

    async enterPass(pass: string) {
        await this.page.locator('#password').fill(pass);
    }

    async enterConPass(c_pass: string) {
        await this.page.locator('#confirm_password').fill(c_pass);
    }
    async clickOnSignUpbtm() {
        await this.page.locator('//button[normalize-space()="Sign up"]').click();
    }
}