import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test';

test.describe('Window and Tab Handling Suite', () => {
    let browser: Browser;
    let context: BrowserContext;
    let page: Page;

    test.beforeAll(async () => {
        browser = await chromium.launch({ headless: false, args: ["--start-maximized"] });
        context = await browser.newContext({ viewport: null });
        page = await context.newPage();
        await page.goto("https://testautomationpractice.blogspot.com/");
    });

    test.afterAll(async () => {
        await browser.close();
    });

    test('Scenario 1: Click button and switch control to the New Tab', async () => {
        // 1. Setup a Promise to catch the window page event asynchronously
        const newTabPromise = context.waitForEvent('page');

        // 2. Click the button that opens the new tab
        // Locating by text since there's no unique ID in the DOM snippet
        await page.locator('button:has-text("New Tab")').click();

        // 3. Await the promise to resolve and gain control of the new page instance
        const newTab = await newTabPromise;

        // 4. Force the new tab to wait until it fully loads its DOM content
        await newTab.waitForLoadState();

        // 5. Verify and log information from the new tab
        const titleOfNewTab = await newTab.title();
        console.log(`Successfully moved control! New Tab Title is: ${titleOfNewTab}`);
        
        // Example Assertion (adjust URL string match based on where it routes to)
        expect(newTab.url()).not.toBe(page.url());

        // 6. CRITICAL: Clean up by closing the secondary tab so your main session stays clean
        await newTab.close();
    });

    test('Scenario 2: Handle Popup Window and interact with both pages', async () => {
        // 1. Start the event listener loop on the context instance
        const popupPromise = context.waitForEvent('page');

        // 2. Click the button that triggers the popup window
        await page.locator('button:has-text("Popup Windows")').click();

        // 3. Catch the popup page reference
        const popupWindow = await popupPromise;
        await popupWindow.waitForLoadState();

        // 4. Interact with the Popup Window
        console.log(`Popup Window URL: ${popupWindow.url()}`);
        
        // You can use standard assertions on the popup window instance
        await expect(popupWindow).toHaveTitle(/.*Selenium*/); // Adjust regex to match target page title

        // 5. Switch focus back to the parent page effortlessly 
        // Playwright doesn't require driver.switchTo() like Selenium; just call the original 'page' locator!
        const mainPageHeader = await page.locator('h1').innerText();
        console.log(`Back on the main page. Header text: ${mainPageHeader}`);

        // 6. Clean up the popup window
        await popupWindow.close();
    });


});