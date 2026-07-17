import { expect, test } from '@playwright/test';

test('Handling dropdowns', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');  

    test.setTimeout(2*60*1000);
    //idnetify the dropdowns 
    //select option

    let countryDropdown = page.locator('#country');

    await countryDropdown.selectOption('Germany');
    await page.waitForTimeout(3000);
    await countryDropdown.selectOption({ label: 'Japan' });
    await page.waitForTimeout(3000);
    await countryDropdown.selectOption({ index: 3 });
    // await countryDropdown.selectOption({ value: 'Uk' });
    // await page.waitForTimeout(3000);
    // await countryDropdown.selectOption({ label: 'USA' });
    // await page.waitForTimeout(3000);
    // await countryDropdown.selectOption({ index: 0 });

    //to assert the selected value
    // await expect(countryDropdown).toHaveValue('India');
    console.log(await countryDropdown.textContent());
    // to ass
    // await expect(countryDropdown).toContainText('India');
    let alloptionsTexts = await countryDropdown.textContent();
    await expect(alloptionsTexts?.includes('India')).toBeTruthy();

    // let alloptions = await countryDropdown.locator('#country>option').all();
    // for (let i = 0; i < alloptions.length; i++) {
    //     console.log(await alloptions[i].textContent());
    // }

    let alloptions = await countryDropdown.locator('#country>option').all();

    for (let option of alloptions) {
        
         let optionText = await option.textContent();
         if(optionText === 'Japan')
         {
            console.log('Japan is present in the dropdown')
            break;
         }
    }   
    





});