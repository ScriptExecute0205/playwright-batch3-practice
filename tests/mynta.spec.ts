import {test, expect } from '@playwright/test';

test("Verify the title - Double Quote", async({page})=>
{

    await page.goto("https://www.myntra.com/boy-tshirts");
    let i = page.locator('//li[contains(@class,"product-base")]');
    console.log(await i.count()) 


});