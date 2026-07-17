import { expect, test, chromium } from "@playwright/test";

//Scenario 1: The Standard Way (Selecting by Value, Label, or Index)

test("Select by Value e g usa", async ({}) => {
  const browser = await chromium.launch({
    headless: false,
    args: ["--start-maximized"],
  });
  const context = await browser.newContext({ viewport: null });
  const page = await context.newPage();
  await page.goto("https://testautomationpractice.blogspot.com/");
  //Locate the dropdowns  using it iD
  const countryDropdown = page.locator("#country");
  //Scenario A: Select option by value (e.g "usa")
  // Note: Usually, <option value="usa">United States</option>
  await countryDropdown.selectOption("usa");
  //Fetch the current selected value from the dropdown
  const selectedValue = await countryDropdown.inputValue();
  console.log(`Selected value: ${selectedValue}`);
  expect(selectedValue).toBe("usa");
  // Clean up
  await browser.close();
});

/*Scenario 2: Extracting and Verifying All Dropdown Options
In interviews, you are often asked to verify if a specific option exists or to count the total number of options in the dropdown. */

test("Select by Label e g India", async ({}) => {
  const browser = await chromium.launch({
    headless: false,
    args: ["--start-maximized"],
  });
  const context = await browser.newContext({ viewport: null });
  const page = await context.newPage();
  await page.goto("https://testautomationpractice.blogspot.com/");
  //Locate the dropdowns  using it iD
  const countryDropdown = page.locator("#country");
  // --- Scenario B: Select by Visible Text / Label ---
  await countryDropdown.selectOption({ label: "United States" });
  // Assertion to verify the selected visible text
  const selectedText = await countryDropdown.evaluate(
    (el: HTMLSelectElement) => el.options[el.selectedIndex].text,
  );
  console.log(`Selected text: ${selectedText}`);
  expect(selectedText).toBe("United States");
  // Clean up
  await browser.close();
});

/* Scenario 3: Iterating and Selecting Every Option (Dynamic Verification)
Another favorite interview question is looping through the dropdown to ensure every single option can be clicked/selected without breaking. */
test("Select by Index e g 3", async ({}) => {
  const browser = await chromium.launch({
    headless: false,
    args: ["--start-maximized"],
  });
  const context = await browser.newContext({ viewport: null });
  const page = await context.newPage();
  await page.goto("https://testautomationpractice.blogspot.com/");
  //Locate the dropdowns  using it iD
  const countryDropdown = page.locator("#country");
  await countryDropdown.selectOption({ index: 2 });
  //Fetch the current selected value from the dropdown
  const selectedValue = await countryDropdown.inputValue();
  console.log(`Selected value: ${selectedValue}`);
  expect(selectedValue).toBe("uk");
  // Clean up
  await browser.close();
});

test("Verify all the dropdowns options", async ({}) => {
  // 1. Launch the browser maximized
  const browser = await chromium.launch({
    headless: false,
    args: ["--start-maximized"],
  });
  const context = await browser.newContext({ viewport: null });
  const page = await context.newPage();

  // 2. Navigate to the website
  await page.goto("https://testautomationpractice.blogspot.com/");

  // 3. Locate all <option> elements inside the country select dropdown
  const dropdownOptions = page.locator("#country option");

  // Scenario A: Assert the total count of countries
  const optionsCount = await dropdownOptions.count();
  console.log(`Total countries found: ${optionsCount}`);
  expect(optionsCount).toBeGreaterThan(0);

  // Scenario B: Get all visible text values
  const rawOptionsText = await dropdownOptions.allInnerTexts();

  // FIX: Trim the whitespace and newlines (\n) from each country name
  const allOptionsText = rawOptionsText.map((text) => text.trim());

  // Print the clean list to the console
  console.log("List of countries (Cleaned):", allOptionsText);

  // Assertion: Check if 'United States' is an available option in the list
  expect(allOptionsText).toContain("United States");

  // 4. Clean up and close the browser
  await browser.close();
});
