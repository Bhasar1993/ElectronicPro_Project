import { Page } from "playwright";
export class SignInpage {

    private page:Page;
    constructor(page:Page) {
        this.page = page;
    }

    async clickOnDontHaveAccountLink() {
        await this.page.locator('//a[@class="btn btn-link btn-sm mt-2"]').click() ;
    }
}