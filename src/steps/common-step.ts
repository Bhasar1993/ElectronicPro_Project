import { Given, Then, When } from "@cucumber/cucumber";
import { chromium, Browser, BrowserContext, Page } from "playwright";
import { Homepage } from "../pages/homepage";
import { SignInpage } from "../pages/signinpage";
import { SignUnpage } from "../pages/signuppage";

let browser: Browser;
let context: BrowserContext;
let page: Page;
let homepage: Homepage;
let signinpage: SignInpage;
let signupage: SignUnpage;

Given('user is on the home page', {timeout:20000},async function () {

    browser = await chromium.launch({ headless: false })
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://electronicpro.odoo.com/');
    await page.screenshot({ path: 'screenshot/homepage.png', fullPage: true });
    await page.waitForTimeout(2000);
});

When('user clicks on signin link', {timeout:20000},async function () {
    homepage = new Homepage(page);
    await homepage.clickOnSignInLink();

});
When('user clicks on create accont link',{timeout:20000}, async function () {
    signinpage = new SignInpage(page);
    await signinpage.clickOnDontHaveAccountLink();
});
When('user enter name as {string}', async function (name: string) {
    signupage = new SignUnpage(page);
    await signupage.enterUserName(name);
});
When('user enter email as {string}', async function (email: string) {
    await signupage.enterEmail(email);
});

When('user enter password as {string}', async function (pass: string) {
    await signupage.enterPass(pass);
});
When('user enter confirm password as {string}', async function (c_pass: string) {
    await signupage.enterConPass(c_pass);
});
When('user click on signup button',{timeout:20000}, async function () {
    await signupage.clickOnSignUpbtm();
    await page.waitForTimeout(3000);

});


Then('user should be navigated to account created successfully page', function () {
   
   
});                
