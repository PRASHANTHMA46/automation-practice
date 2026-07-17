import { test, expect, chromium } from '@playwright/test';

test('Scenario 1: Multi-select dropdown choices and assertions', async () => {
    const browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();
    await page.goto('https://testautomationpractice.blogspot.com/');

    const animalDropdown = page.locator('#animals');

    // 1. Select multiple options simultaneously using their 'value' attributes in an array
    await animalDropdown.selectOption(['cheetah', 'dog', 'giraffe']);

    // 2. Fetch the currently selected values
    const selectedValues = await animalDropdown.inputValue(); 
    // Note: For multi-select elements, you can also evaluate the exact selected properties
    const evaluatedValues = await animalDropdown.evaluate((el: HTMLSelectElement) => 
        Array.from(el.selectedOptions).map(option => option.value)
    );

    console.log('Selected Animal values:', evaluatedValues);

    // 3. Web-first Assertion to check the active selections
    await expect(animalDropdown).toHaveValues(['cheetah', 'dog', 'giraffe']);

    await browser.close();
});


test('Scenario 2: Multi-select by visible label text strings', async ({  }) => {
    const browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();
    await page.goto('https://testautomationpractice.blogspot.com/');

    const animalDropdown = page.locator('#animals');

    // Select options by their visible inner text labels
    await animalDropdown.selectOption([
        { label: 'Cat' },
        { label: 'Deer' },
        { label: 'Elephant' }
    ]);

    // Assert that the selection updated accurately
    await expect(animalDropdown).toHaveValues(['cat', 'deer', 'elephant']);
});

test('Scenario 3: Verify if the dropdown options are sorted alphabetically', async ({  }) => {
    const browser = await chromium.launch({ headless: false, args: ['--start-maximized'] });
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();
    await page.goto('https://testautomationpractice.blogspot.com/');

    // Get all option elements inside the animal select box
    const options = page.locator('#animals option');
    
    // Extract raw inner text values, then map/trim them to clean them up
    const rawTextArray = await options.allInnerTexts();
    const cleanTextArray = rawTextArray.map(text => text.trim());

    console.log('Original DOM Order:', cleanTextArray);

    // Create a copy of the array and sort it alphabetically
    const expectedSortedArray = [...cleanTextArray].sort();

    // Assert that the original order matches the sorted order perfectly
    expect(cleanTextArray).toEqual(expectedSortedArray);
    console.log('Success! The list box is verified to be sorted alphabetically.');
});
