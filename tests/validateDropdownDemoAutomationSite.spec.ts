import {test,expect} from '@playwright/test';

test('Select the dropdown values',async({page})=>{
    const skillsDropdown= page.locator('#Skills');

    await page.goto('https://demo.automationtesting.in/Register.html');

    //Validate the default value of the Select dropdown
    await expect(skillsDropdown).toHaveValue('');
    await expect(skillsDropdown).toHaveText('Select Skills');

    //Select the value from dropdown by value
    await skillsDropdown.selectOption('Java');

    //Select the value from dropdown by label
    await skillsDropdown.selectOption({label : 'MySQL'});

    //Validate the selected value
    await expect(skillsDropdown).toHaveValue('MySQL');
        
});