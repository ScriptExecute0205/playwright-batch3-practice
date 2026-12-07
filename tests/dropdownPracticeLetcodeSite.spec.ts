import { test, expect } from '@playwright/test';

test('Dropdown practice Letcode Site', async ({ page }) => {
    const fruitDropdown = page.locator('#fruits');

    await page.goto('https://letcode.in/dropdowns');
    await expect(fruitDropdown).toHaveValue('header');
    await fruitDropdown.selectOption('1');
    await fruitDropdown.selectOption({label: 'Banana'});
    await expect(fruitDropdown).toHaveValue('3');
    await expect(fruitDropdown.locator('option:checked')).toHaveText('Banana');
});