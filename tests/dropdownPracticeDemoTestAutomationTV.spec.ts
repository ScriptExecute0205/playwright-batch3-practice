import { test, expect } from '@playwright/test';

test('Dropdown Practice Demo Test Automation TV', async ({ page }) => {
    //Locators
    const favoriteColorsDrodown =  page.getByRole('combobox', {name: 'Select your favorite color'});

    await page.goto('https://demo.testautomationtv.com/lists-dropdowns');
    await expect(favoriteColorsDrodown).toHaveValue('');
    await favoriteColorsDrodown.selectOption('red');
    await favoriteColorsDrodown.selectOption({label: 'Red'});
    await expect(favoriteColorsDrodown).toHaveValue('red');

});
