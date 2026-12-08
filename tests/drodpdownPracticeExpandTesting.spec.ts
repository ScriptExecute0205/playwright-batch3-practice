import { test, expect } from '@playwright/test';

test('Dropdown Practice Expand Testing Site - Simple Dropdown', async ({ page }) => {
    const simpleDropdown = page.locator('#dropdown');
    await page.goto('https://practice.expandtesting.com/dropdown');

    await expect(simpleDropdown).toHaveValue('');
    await simpleDropdown.selectOption({ label: 'Option 1' });
    await expect(simpleDropdown).toHaveValue('1');
    await expect(simpleDropdown.locator('option:checked')).toHaveText('Option 1');
});

test('Validate Elements per page dropdown', async ({ page }) => {
    const paginationDropdown = page.locator('#elementsPerPageSelect');

    await page.goto('https://practice.expandtesting.com/dropdown');

    //Validate the default value
    await expect(paginationDropdown).toHaveValue('10');

    //Select Value from dropdown
    await paginationDropdown.selectOption('20');
    await paginationDropdown.selectOption({ label: '50' });

    //Validate the selected value
    await expect(paginationDropdown).toHaveValue('50');
});

test('Validate the Country Dropdown', async ({ page }) => {
    const countryDropdown = page.locator('#country');

    await page.goto('https://practice.expandtesting.com/dropdown');

    //Validate the default value
    await expect(countryDropdown).toHaveValue('');

    //Select the Country from dropdown
    await countryDropdown.selectOption('FR');
    await countryDropdown.selectOption({ label: 'France' });

    //Validate the selected value
    await expect(countryDropdown).toHaveValue('FR');
    await expect(countryDropdown.locator('option:checked')).toHaveText('France');
});