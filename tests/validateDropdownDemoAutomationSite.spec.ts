import { test, expect } from '@playwright/test';

test('Select the dropdown values', async ({ page }) => {
    //Locators
    const skillsDropdown = page.locator('#Skills');

    //Navigate to App URL
    await page.goto('https://demo.automationtesting.in/Register.html');

    //Validate the default value of the Select dropdown
    await expect(skillsDropdown).toHaveValue('');
    await expect(skillsDropdown).toContainText('Select Skills');

    //Select the value from dropdown by value
    await skillsDropdown.selectOption('Java');
    //Validate the selected value
    await expect(skillsDropdown).toHaveValue('Java');

    //Select the value from dropdown by label
    await skillsDropdown.selectOption({ label: 'MySQL' });
    //Validate the selected value
    await expect(skillsDropdown).toHaveValue('MySQL');
    await expect(skillsDropdown).toContainText('MySQL');

    //chaining locator
    const dropdownValuesCount = await skillsDropdown.locator('option').count();
    console.log('Dropdown values count is: ', dropdownValuesCount);
});