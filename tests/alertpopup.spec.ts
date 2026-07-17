import { test, expect, chromium, Browser, BrowserContext, Page } from "@playwright/test";


let browser: Browser;
    let context: BrowserContext;
    let page: Page;

    // Runs before EACH individual test block
    test.beforeEach(async () => {
        browser = await chromium.launch({
            headless: false,
            args: ["--start-maximized"],
        });
        context = await browser.newContext({ viewport: null });
        page = await context.newPage();
        await page.goto("https://testautomationpractice.blogspot.com/");
    });

    // Closes the browser after EACH individual test finishes
    test.afterEach(async () => {
        await browser.close();
    });

/*
 Scenario 1: Intercepting a Simple Alert, Logging, and Accepting
This code demonstrates how to set up a listener to capture the alert message text, 
print it to the console, and click "OK" (accept it).

*/
test("Scenario 1: Handle simple alert, capture text, and accept", async () => {

  // 1. MUST set up the dialog listener BEFORE triggering the action
  page.on("dialog", async (dialog) => {
    // Verify the type of dialog (alert, confirm, or prompt)
    console.log(`Dialog type detected: ${dialog.type()}`);

    // Extract and print the message text inside the alert
    const alertText = dialog.message();
    console.log(`Alert message text: ${alertText}`);

    // Interview Assertion: Verify the exact message text shown in the alert popup
    expect(alertText).toBe("I am an alert box!"); // Adjust string based on site's exact text

    // Click the 'OK' button on the alert box
    await dialog.accept();
  });

  // 2. Click the button that triggers the simple alert
  await page.locator("#alertBtn").click();

  await browser.close();
});

/*
 Scenario 2: Handling Confirmation and Prompt Alerts
Since you have Confirmation Alert (#confirmBtn) and Prompt Alert (#promptBtn) right next to it, 
interviewers will inevitably ask how to handle them (e.g., clicking "Cancel" or typing text into a prompt).

*/

test("Scenario 2: Handle confirmation alert (clicking Cancel)", async ({}) => {


  // Setup listener to dismiss (click Cancel/No) on a Confirmation popup
  page.on("dialog", async (dialog) => {
    console.log(`Message inside confirmation box: ${dialog.message()}`);

    // Dismiss clicks 'Cancel' or the 'X' button
    await dialog.dismiss();
  });

  await page.locator("#confirmBtn").click();
});

test("Scenario 3: Handle Prompt alert (typing text into the popup)", async ({}) => {


  const expectedName = "Mohan";

  // Setup listener to type into the prompt box and accept it
  page.on("dialog", async (dialog) => {
    console.log(`Prompt text asking: ${dialog.message()}`);

    // Pass the text input string inside accept() to type into the prompt
    await dialog.accept(expectedName);
  });

  await page.locator("#promptBtn").click();

  // Interview tip: Practice sites usually print the result back to the UI page
  // Look at <p id="demo"></p> in your HTML snippet
  await expect(page.locator("#demo")).toContainText(expectedName);
});
