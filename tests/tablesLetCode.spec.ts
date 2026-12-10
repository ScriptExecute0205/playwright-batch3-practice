import { test, expect } from '@playwright/test';
import { table } from 'node:console';
import { convertProcessSignalToExitCode } from 'node:util';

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

test('Shopping List - Data Tables Let code', async ({ page }) => {
    const table = page.locator('#shopping');
    const tableTitle = page.locator('#shopping-title');
    const headers = table.locator('thead tr th');
    const tableBody = table.locator('tbody')
    const tableRows = table.locator('tbody tr');
    const firstColumn = table.locator('tbody tr td:nth-child(1)');
    const secondColumn = table.locator('tbody tr td:nth-child(2)');

    await page.goto('https://letcode.in/table');
    expect(tableTitle).toHaveText('Shopping List');

    await expect(table).toBeVisible();

    //Count of headers
    const headersCount = await headers.count();
    console.log('Header Count:', headersCount);

    //Count of table body
    const tbodyCount = await tableBody.count();
    console.log('tbody count:', tbodyCount);

    //Count of rows
    const rowsCount = await tableRows.count();
    console.log('Rows count:', rowsCount);

    //Count first column cells
    const firstColumnCount = await firstColumn.count();
    console.log('First column count:', firstColumnCount);

    //Count second column cells
    const secondColumnCount = await secondColumn.count();
    console.log('Second coulmn count:', secondColumnCount);

    //Validate the header count, text
    //toHaveCount works on locator not on string
    await expect(headers).toHaveCount(2);
    await expect(headers).toHaveText(['Items', 'Price']);

    //Validate Apple price is 180
    const appleRow = tableRows.filter({ hasText: 'Apple' });
    const applePrice= appleRow.locator('td').nth(1);
    await expect(applePrice).toHaveText('180');

    //Validate the Corn price is 480
    const cornRow=  tableRows.filter({hasText:'Corn'});
    const cornPrice = cornRow.locator('td').nth(1)
    await expect(cornPrice).toHaveText('480');

    
});
