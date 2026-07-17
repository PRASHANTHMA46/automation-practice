import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test';

test.describe('Mouse Hover & Interaction Suite with Active Session', () => {
    // Declare global variables to share the session
    let browser: Browser;
    let context: BrowserContext;
    let page: Page;

    // 1. Setup the active session once before any tests run
    test.beforeAll(async () => {
        browser = await chromium.launch({
            headless: false,
            args: ["--start-maximized"],
        });
        context = await browser.newContext({ viewport: null });
        page = await context.newPage();
        await page.goto("https://testautomationpractice.blogspot.com/");
    });

    // 2. Tear down the browser context cleanly after all tests finish
    test.afterAll(async () => {
        await browser.close();
    });

    test('Scenario 1: Hover and click Mobiles link', async () => {
        const hoverButton = page.locator('button.dropbtn:has-text("Point Me")');
        const mobilesLink = page.locator('.dropdown-content a:has-text("Mobiles")');

        // Hover to reveal menu
        await hoverButton.hover();
        
        // Assert visibility state
        await expect(mobilesLink).toBeVisible();

        // Perform the click action
        await mobilesLink.click();
        console.log("Successfully clicked Mobiles under the shared session.");
    });

    test('Scenario 2: Hover and click Laptops link', async () => {
        const hoverButton = page.locator('button.dropbtn:has-text("Point Me")');
        await hoverButton.scrollIntoViewIfNeeded();
        const laptopsLink = page.locator('.dropdown-content a:has-text("Laptops")');

        // Hover again (since moving away or clicking might have hidden the menu)
        await hoverButton.hover();
        
        // Assert and click
        await expect(laptopsLink).toBeVisible();
        await laptopsLink.click();
        console.log("Successfully clicked Laptops under the shared session.");
    });
});