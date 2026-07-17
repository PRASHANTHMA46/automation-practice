import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test';
import * as path from 'path'; // Cleaned import syntax
import * as fs from 'fs';     // Cleaned import syntax

test.describe('File Upload Scenarios Suite', () => {
    let browser: Browser;
    let context: BrowserContext;
    let page: Page;

   // FIX: Replaced __dirname with process.cwd() to fix the ES Module errors
    const fileToUpload = path.resolve(process.cwd(), 'dummy_test.txt');
    const file1 = path.resolve(process.cwd(), 'dummy1.txt');
    const file2 = path.resolve(process.cwd(), 'dummy2.txt');

    test.beforeAll(async () => {
        // 2. DYNAMICALLY CREATE THE DUMMY FILES IN THE DIRECTORY
        fs.writeFileSync(fileToUpload, 'This is single file mock data.');
        fs.writeFileSync(file1, 'This is multiple file 1 mock data.');
        fs.writeFileSync(file2, 'This is multiple file 2 mock data.');
        console.log("Mock test files created successfully.");

        browser = await chromium.launch({
            headless: false,
            args: ["--start-maximized"],
        });
        context = await browser.newContext({ viewport: null });
        page = await context.newPage();
        await page.goto("https://testautomationpractice.blogspot.com/");
    });

    test.afterAll(async () => {
        await browser.close();

        // 3. GOOD PRACTICE: Clean up and delete the dummy files after the tests finish
        if (fs.existsSync(fileToUpload)) fs.unlinkSync(fileToUpload);
        if (fs.existsSync(file1)) fs.unlinkSync(file1);
        if (fs.existsSync(file2)) fs.unlinkSync(file2);
        console.log("Mock test files cleaned up successfully.");
    });

    test('Scenario 1: Upload a Single File and Submit', async () => {
        const singleFileInput = page.locator('#singleFileInput');

        // This will now pass since the file actually exists!
        await singleFileInput.setInputFiles(fileToUpload);
        console.log(`Successfully attached single file: ${fileToUpload}`);

        await page.locator('button:has-text("Upload Single File")').click();

        const statusMessage = page.locator('#singleFileStatus');
        await expect(statusMessage).toBeVisible();
        console.log("Single file uploaded and verified successfully.");
    });

    test('Scenario 2: Upload Multiple Files simultaneously', async () => {
        // Note: Looking closely at the site's HTML layout, the multiple files input ID is usually '#multipleFilesInput'
        const multipleFilesInput = page.locator('#multipleFilesInput');

        await multipleFilesInput.setInputFiles([file1, file2]);
        console.log("Successfully attached multiple files.");

        await page.locator('button:has-text("Upload Multiple Files")').click();

        const multipleStatus = page.locator('#multipleFilesStatus');
        await expect(multipleStatus).toBeVisible();
    });
});