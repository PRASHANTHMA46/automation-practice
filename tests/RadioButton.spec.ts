import { test, expect, chromium } from '@playwright/test';

test("Scenario 1: Check radio buttons and assert selection states", async () => {
    // 1. Launch the browser maximized
    const browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();
    
    // 2. Navigate to the website
    await page.goto("https://testautomationpractice.blogspot.com/");

    // 3. Locate the radio buttons using their unique IDs
    const maleRadio = page.locator('#male');
    const femaleRadio = page.locator('#female');

    // --- Action & Assertion Part 1: Select Male ---
    await maleRadio.check();
    
    // Assertions to ensure Male is checked and Female is not
    await expect(maleRadio).toBeChecked();
    await expect(femaleRadio).not.toBeChecked();
    console.log("Male radio button successfully selected and verified.");

    // --- Action & Assertion Part 2: Toggle to Female ---
    await femaleRadio.check();

    // Assertions to ensure the choice automatically toggled
    await expect(femaleRadio).toBeChecked();
    await expect(maleRadio).not.toBeChecked();
    console.log("Female radio button successfully selected and verified.");

    // 4. Clean up and close the browser
    await browser.close();
});

test("Scenario 2: Dynamic state evaluation and conditional clicking", async ({  }) => {

    // 1. Launch the browser maximized
    const browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    const maleRadio = page.locator('#male');
    await maleRadio.scrollIntoViewIfNeeded();

    // Read the boolean state of the radio button directly
    const isMaleChecked = await maleRadio.isChecked();
    console.log(`Is Male checked by default? ${isMaleChecked}`);

    // Conditional action based on the state
    if (!isMaleChecked) {
        await maleRadio.check();
        console.log("Male option wasn't selected, so we selected it now.");
    }

    // Final assertion confirmation
    await expect(maleRadio).toBeChecked();
});

//Scenario 1: Basic Checking, Unchecking, and Assertions
test("Scenario 1: Basic check, uncheck, and state validations", async () => {
    const browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Locate individual elements using ID selectors
    const sundayCheckbox = page.locator('#sunday');
    const mondayCheckbox = page.locator('#monday');

    // 1. Select the checkboxes
    await sundayCheckbox.check();
    await mondayCheckbox.check();

    // 2. Web-first Assertions: Confirm they are selected
    await expect(sundayCheckbox).toBeChecked();
    await expect(mondayCheckbox).toBeChecked();
    console.log("Sunday and Monday checked successfully.");

    // 3. Uncheck an item
    await sundayCheckbox.uncheck();

    // 4. Confirm the state changed
    await expect(sundayCheckbox).not.toBeChecked();
    await expect(mondayCheckbox).toBeChecked(); // Stays checked
    console.log("Sunday unchecked successfully.");

    await browser.close();
});

test("Scenario 2: Dynamic selection of multiple checkboxes", async () => {
    const browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Locate all checkboxes using a common class or attribute
    const checkboxes = page.locator('.checkbox-input');

    // Iterate through each checkbox and select it
    for (let i = 0; i < (await checkboxes.count()); i++) {
        const checkbox = await checkboxes.nth(i);
        await checkbox.check();
        console.log(`Checkbox ${i + 1} selected.`);
    }

    // Final assertion to confirm all checkboxes are selected
    for (let i = 0; i < (await checkboxes.count()); i++) {
        const checkbox = await checkboxes.nth(i);
        await expect(checkbox).toBeChecked();
    }
    console.log("All checkboxes selected successfully.");

    await browser.close();
});


//Scenario 2: Selecting Multiple Checkboxes Using a Loop (Dynamic Selection)
test("Scenario 2: Select multiple specific checkboxes using an array loop", async ({}) => {
     const browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Define the specific days you want to target
    const targetDays = ['sunday', 'tuesday', 'friday'];

    // Loop through the array and dynamically construct the locator
    for (const day of targetDays) {
        const checkbox = page.locator(`#${day}`);
        await checkbox.check();
        
        // Assert each one as it gets checked
        await expect(checkbox).toBeChecked();
    }
    
    console.log(`Successfully checked the following options: ${targetDays.join(', ')}`);
});


//Scenario 3: Checking All Checkboxes on the Page Simultaneously
test("Scenario 3: Select all checkboxes inside the Days section", async ({ }) => {
    const browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    // Locate all checkbox input elements inside the form group block
    // Looking at the snippet: <input type="checkbox" class="form-check-input">
    const allDayCheckboxes = page.locator('.form-check-inline input[type="checkbox"]');
    const totalCount = await allDayCheckboxes.count();

    console.log(`Total day checkboxes found: ${totalCount}`); // Should print 7

    // Loop through all found locators and check them
    for (let i = 0; i < totalCount; i++) {
        const checkbox = allDayCheckboxes.nth(i);
        
        // Dynamic check: only click it if it isn't already checked
        if (!await checkbox.isChecked()) {
            await checkbox.check();
        }
    }

    // Ultimate verification: Assert that every checkbox is successfully checked
    for (let i = 0; i < totalCount; i++) {
        await expect(allDayCheckboxes.nth(i)).toBeChecked();
    }
    
    console.log("All day checkboxes verified as checked.");
});

