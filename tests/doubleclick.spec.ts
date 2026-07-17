import { test, expect, chromium, Browser, BrowserContext, Page } from '@playwright/test';

test.describe('Mouse Actions - Double Click Suite', () => {
    let browser: Browser;
    let context: BrowserContext;
    let page: Page;

    test.beforeAll(async () => {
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
    });

    test('Scenario 1: Perform double click and verify text copy action', async () => {
        // 1. Locate the elements (using standard IDs for this practice section)
        const field1 = page.locator('#field1');
        const field2 = page.locator('#field2');
        const copyTextButton = page.locator('button:has-text("Copy Text")');

        // 2. Pre-condition Verification: Field 2 should be empty initially
        await expect(field2).toHaveValue('');

        // 3. Interview Action: Perform the specialized double click
        await copyTextButton.dblclick();
        console.log("Successfully performed a double-click on the 'Copy Text' button.");

        // 4. Extract the value from Field 1 to verify what should have been copied
        const expectedText = await field1.inputValue();

        // 5. Post-condition Assertion: Verify Field 2 now contains the exact text from Field 1
        await expect(field2).toHaveValue(expectedText);
        console.log(`Verified! Field 2 now contains: ${expectedText}`);
    });

    test('Verify double click copies text from Field1 to Field2', async () => {
        // 1. Define locators based on the DOM structure
        const field1 = page.locator('#field1');
        const field2 = page.locator('#field2');
        const copyTextBtn = page.locator('button:has-text("Copy Text")');

        // 2. Pre-condition Verification: Make sure destination field starts blank
        await expect(field2).toHaveValue('');

        // 3. Extract the initial value from Field1 to know what text we expect to see
        const sourceText = await field1.inputValue();
        console.log(`Text present in Field1: "${sourceText}"`);

        // 4. Action: Perform the double click on the button
        await copyTextBtn.dblclick();
        console.log("Double click action performed on Copy Text button.");

        // 5. Post-condition Assertion: Verify Field2 successfully updated
        await expect(field2).toHaveValue(sourceText);
        
        // Log the final updated value for verification
        const destinationText = await field2.inputValue();
        console.log(`Confirmation: Text in Field2 is now "${destinationText}"`);
    });

    test('Scenario 1: Perform drag and drop using Playwright clean API', async () => {
        // 1. Locate the source and target elements using their unique IDs
        const sourceElement = page.locator('#draggable');
        const targetElement = page.locator('#droppable');

        // 2. Action: Perform drag and drop in a single command
        await sourceElement.dragTo(targetElement);
        console.log("Drag and drop action completed successfully using dragTo().");

        // 3. Post-condition Assertion: Verify successful drop
        // Usually, practice sites change the text layout or class properties upon a successful drop.
        // Let's assert the target box text changes or contains the expected drop text.
        await expect(targetElement).toHaveText('Dropped!'); // Adjust if the website displays a different success word
    });


    //, searching/scrolling for an item
    
    test('Scenario 1: Click to expand dropdown and select a visible item', async () => {
        // 1. Locate the input box that expands the dropdown menu
        const comboBoxInput = page.locator('#comboBox');
        
        // 2. Click the input field to display the hidden panel (<div id="dropdown">)
        await comboBoxInput.click();
        
        // 3. Locate the target item by text inside the expanded options list
        const targetOption = page.locator('#dropdown .option', { hasText: 'Item 3' });
        
        // 4. Click the item
        await targetOption.click();
        console.log("Successfully selected 'Item 3'.");

        // 5. Assertion: Verify the input box updated its value attribute
        await expect(comboBoxInput).toHaveValue('Item 3');
    });

    test('Scenario 2: Select a hidden option requiring scrolling', async () => {
        const comboBoxInput = page.locator('#comboBox');
        await comboBoxInput.click();

        // Target an option further down the scroll list (e.g., Item 8 or a brand name)
        const lowerOption = page.locator('#dropdown .option').newValue ?? page.locator('#dropdown .option:has-text("Item 6")'); 
        
        // Interview Trick: Playwright's click action automatically handles scrolling elements into view!
        // But if an interviewer asks how to explicitly scroll an element into view first:
        await lowerOption.scrollIntoViewIfNeeded();
        console.log("Scrolled target option into view.");

        await lowerOption.click();
        
        // Post-condition Assertion
        await expect(comboBoxInput).toHaveValue('Item 6');
        console.log("Successfully scrolled and selected 'Item 6'.");
    });

});