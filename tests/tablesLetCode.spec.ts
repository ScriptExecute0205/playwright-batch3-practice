import { test, expect } from '@playwright/test';
import { table } from 'node:console';

test('Tables Practice', async ({ page }) => {

    await page.goto('https://letcode.in/table');

    //Highlight email address
    const tableHeaderEmailAddress = await page.locator('#simpletable thead tr th:nth-child(3)').textContent();
    console.log(tableHeaderEmailAddress);

    //Highlight Yashwanth row
    const yashwantRow = await page.locator('#simpletable tbody tr:nth-child(2)').textContent();
    console.log(yashwantRow);

    //Highlight man
    const manTableData = await page.locator('#simpletable tbody tr:nth-child(3) td:nth-child(2)').textContent();
    console.log(manTableData);

    //Highlight koushik@letcode.in
    const emailIdData = await page.locator('#simpletable tbody tr:nth-child(1) td:nth-child(3)').textContent();
    console.log(emailIdData);
    expect(emailIdData).toStrictEqual('koushik@letcode.in');
});

