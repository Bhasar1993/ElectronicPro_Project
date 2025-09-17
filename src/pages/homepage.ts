import { Page } from "playwright";
export class Homepage {

    private page:Page;
    constructor(page:Page) {
        this.page = page;
    }

    async clickOnSignInLink() {
        await this.page.locator('//a[@class="nav-link o_nav_link_btn ms-2 border px-3"]').click() ;
    }
}