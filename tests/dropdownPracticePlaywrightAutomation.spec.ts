import { test, expect } from '@playwright/test';

test('Dropdown practice for Playwright Automation Site', async ({ page }) => {
    const countryDropdown = page.getByTestId('dropdown-country');

    //Navigate to Application URL
    await page.goto('https://www.playwrightautomation.com/practice.html');

    //Validate by default dropdown value
    await expect(countryDropdown).toHaveValue('');

    //Select value from dropdown
    await countryDropdown.selectOption('Australia');
    await countryDropdown.selectOption({ index: 3 });
    await countryDropdown.selectOption({ label: 'India' });

    //Validate the selected Valuea
    await expect(countryDropdown).toHaveValue('india');
    await expect(countryDropdown).toHaveValue(/India/i);

    const selectedValue = countryDropdown.locator('option:checked');
    await expect(selectedValue).toHaveText('India');

    await expect(countryDropdown.locator('option:checked')).toHaveText('India');
});

test('Select the job title from dropdown', async ({ page }) => {
    //Locators at the beginning
    const jobTitleDropdown = page.getByTestId('bootstrap-dropdown');
    const optionList = page.getByRole('listbox', { name: 'Job Title options' });
    const options = optionList.getByRole('option');
    const expectedJobTitles = [
        'Automation Tester',
        'QA Engineer',
        'QA Lead',
        'Software Engineer',
        'Software Architect',
        'DevOps Engineer',
        'Business Analyst',
        'Database Administrator',
        'Network Administrator',
        'Product Manager'
    ]

    await page.goto('https://www.playwrightautomation.com/practice.html');
    await expect(jobTitleDropdown).toBeVisible();
    await expect(jobTitleDropdown).toContainText('-- Select --');
    //Why click option used- not regular dropdown with select tag
    await jobTitleDropdown.click();

    //Verify option list to be visible
    await expect(optionList).toBeVisible();

    const optionsCount = await options.count();
    const actualJobTitles = await options.allTextContents();
    
    //Get the count for Options from option list
    console.log(await options.count());
    console.log(optionsCount);

    //get all the options list
    console.log(await options.allTextContents());

    //Compare arrays
    console.log(actualJobTitles);
    expect(actualJobTitles).toEqual(expectedJobTitles);
});

test('Multiselect Dropdown', async ({ page }) => {

    await page.goto('https://www.playwrightautomation.com/practice.html');


});