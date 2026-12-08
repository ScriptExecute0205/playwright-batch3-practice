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

    //ToHaveText()- to make it working need to use chaining locator
    const selectedOption = skillsDropdown.locator('option:checked');
    await expect(selectedOption).toHaveText('MySQL');

    //chaining locator
    const dropdownValuesCount = await skillsDropdown.locator('option').count();
    console.log('Dropdown values count is: ', dropdownValuesCount);
});

test('Validate the Date of Birth dropdown', async ({ page }) => {
    const yearDropdown = page.getByPlaceholder('Year');
    const monthDropdown = page.getByPlaceholder('Month');
    const dayDropdown = page.getByPlaceholder('Day');

    await page.goto('https://demo.automationtesting.in/Register.html');

    //Select the year from dropdown 
    await yearDropdown.selectOption('2000');
    await expect(yearDropdown).toHaveValue('2000');

    await yearDropdown.selectOption({ label: '2002' });
    //toHaveText()- compares against all the dropdown values -to validate against sepcific values use locator chaining
    await expect(yearDropdown.locator('option:checked')).toHaveText('2002');

    //Select the Month from dropdown
    await monthDropdown.selectOption("January");
    await expect(monthDropdown).toHaveValue('January');

    await monthDropdown.selectOption({ label: "March" });
    await expect(monthDropdown.locator('option:checked')).toHaveText('March');

    //Select the Day from dropdown
    await dayDropdown.selectOption('10');
    await expect(dayDropdown).toHaveValue('10');

    await dayDropdown.selectOption("22");
    await expect(dayDropdown.locator('option:checked')).toHaveText('22');
});

test('Multiselect dropdown', async ({ page }) => {
    await page.goto('https://demo.automationtesting.in/Register.html');

    const languageDropdown= page.locator('#msdd');
    const dropdownOPtions= page.locator('.ui-autocomplete.ui-front');
    const selectedOptions =  page.locator('')
})