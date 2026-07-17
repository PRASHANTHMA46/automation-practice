import { test, expect, chromium } from "@playwright/test";

test("Scenario 1: Basic filling, console logging, and element clearing", async () => {
  const browser = await chromium.launch({
    headless: false,
    args: ["--start-maximized"],
  });
  const context = await browser.newContext({ viewport: null });
  const page = await context.newPage();
  await page.goto("https://testautomationpractice.blogspot.com/");

  // 1. Locate the fields using the unique IDs
  const nameInput = page.locator("#name");
  const emailInput = page.locator("#email");
  const phoneInput = page.locator("#phone");

  // 2. Perform fill actions
  await nameInput.fill("John Doe");
  await emailInput.fill("john.doe@example.com");
  await phoneInput.fill("9876543210");

  // 3. Extract values using .inputValue() and log to the console
  const typedName = await nameInput.inputValue();
  const typedEmail = await emailInput.inputValue();
  const typedPhone = await phoneInput.inputValue();

  console.log(`Entered Name: ${typedName}`);
  console.log(`Entered Email: ${typedEmail}`);
  console.log(`Entered Phone: ${typedPhone}`);

  // 4. Assertions to confirm the values are accurately populated
  await expect(nameInput).toHaveValue("John Doe");
  await expect(emailInput).toHaveValue("john.doe@example.com");
  await expect(phoneInput).toHaveValue("9876543210");

  // 5. Interview Scenario: How to clear fields?
  // You can pass an empty string, or use the dedicated .clear() method
  await nameInput.clear();
  await expect(nameInput).toHaveValue("");

  await browser.close();
});

test("Scenario 2: Attribute and constraint validations", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const nameInput = page.locator("#name");
  const phoneInput = page.locator("#phone");

  // A. Validate Placeholders
  const namePlaceholder = await nameInput.getAttribute("placeholder");
  console.log(`Name placeholder is: ${namePlaceholder}`);
  expect(namePlaceholder).toBe("Enter Name");

  // B. Validate Required Attribute (Mandatory status)
  // The HTML contains the standalone 'required' attribute for Name
  const isRequired = await nameInput.getAttribute("required");
  expect(isRequired).not.toBeNull(); // It will return "" or true-like if present

  // C. Validate Character Limitation (maxlength)
  // Phone field has a maxlength="10" constraint in the HTML snippet
  const phoneMaxLength = await phoneInput.getAttribute("maxlength");
  console.log(`Phone field MaxLength: ${phoneMaxLength}`);
  expect(phoneMaxLength).toBe("10");

  // Interview trick: Try to type 12 characters into a 10-char max field
  await phoneInput.fill("123456789012");

  // Playwright honors standard text restrictions; assert it truncated to 10 chars
  await expect(phoneInput).toHaveValue("1234567890");
});

test("Scenario 3: Locating fields using user-facing locators instead of IDs", async ({
  page,
}) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // A. Locate by Placeholder Text
  const nameInput = page.getByPlaceholder("Enter Name");
  await nameInput.fill("Alice");
  await expect(nameInput).toHaveValue("Alice");

  // B. Locate by Associated Label Text
  // Looking at the snippet: <label for="textbox">Email:</label>
  const emailInput = page.getByPlaceholder("Enter EMail");
  await emailInput.fill("alice@example.com");
  await expect(emailInput).toHaveValue("alice@example.com");
});
