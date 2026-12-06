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
    ];
    const dropdownCombobox = jobTitleDropdown.getByRole('combobox');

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

    //Select the QA Lead role from dropdown
    const qaLeadRole = jobTitleDropdown.getByRole('option', { name: 'QA Lead' });
    await qaLeadRole.click();

    //Validate the selected value
    await expect(dropdownCombobox).toHaveText('QA Lead');
});

test('Select value from Sorted Animal Dropdown', async ({ page }) => {
    //Locators
    const sortedAnimalDropdown = page.getByTestId('dropdown-sorted');
    const expectedSortedAnimalList = [
        'Cat',
        'Cheetah',
        'Deer',
        'Dog',
        'Elephant',
        'Fox',
        'Giraffe',
        'Lion',
        'Rabbit',
        'Zebra'
    ];

    await page.goto('https://www.playwrightautomation.com/practice.html');

    //Select value from dropdown
    await sortedAnimalDropdown.selectOption('Elephant');
    await sortedAnimalDropdown.selectOption({ label: 'Rabbit' });

    //Validate the selected value
    await expect(sortedAnimalDropdown).toHaveValue('rabbit');

    const options = sortedAnimalDropdown.locator('option');

    console.log(await sortedAnimalDropdown.locator('option').allTextContents());
    await expect(sortedAnimalDropdown.locator('option')).toHaveText(expectedSortedAnimalList);

    //Compare arrays Actual vs Expected
    expect(await options.allTextContents()).toEqual(expectedSortedAnimalList);
});

test('Dynamic dependent dropdown', async ({ page }) => {
    //Locators
    const countryDropdown = page.getByTestId('dep-dropdown-country');
    const selectedValueText= page.getByTestId('dep-selected-display');
    const stateDropdown= page.getByTestId('dep-dropdown-state');
    const cityDropdown= page.getByTestId('dep-dropdown-city');

    await page.goto('https://www.playwrightautomation.com/practice.html');

    //Validate by default no value selected
    await expect(countryDropdown).toHaveValue('');

    //Validate by default State, City dropdown are disabled if Country not selected
    await expect(stateDropdown).toBeDisabled();
    await expect(cityDropdown).toBeDisabled();

    //Select country value from dropdown
    await countryDropdown.selectOption('usa');
    await countryDropdown.selectOption({ label: 'UK' });

    //Validate the selected dropdown value
    await expect(countryDropdown).toHaveValue('uk');

    //Validate the selected value text
    await expect(selectedValueText).toHaveText('UK');

    //Select the State from dropdown
    await expect(stateDropdown).toHaveValue('');
    await stateDropdown.selectOption('scotland');
    await expect(stateDropdown).toHaveValue('scotland');
    await expect(selectedValueText).toHaveText('UK → Scotland');
    
    //Select City value from dropdown
    await expect(cityDropdown).toBeDisabled();
    await expect(cityDropdown).toHaveValue('');
    await cityDropdown.selectOption({label:'Glasgow'});
    await expect(cityDropdown).toHaveValue('glasgow');
    await expect(selectedValueText).toHaveText('UK → Scotland → Glasgow');
});

test('Multiselect Dropdown', async ({ page }) => {
    //Locators
    const multiSelectDropdown = page.getByTestId('multiselect-colors');

    await page.goto('https://www.playwrightautomation.com/practice.html');

    await multiSelectDropdown.scrollIntoViewIfNeeded();
    await multiSelectDropdown.highlight();

    //check by default values are not selected
    await expect(multiSelectDropdown).toHaveValues([]);

    const selectedBrands = ['nike', 'adidas', 'puma', 'levis'];
    await multiSelectDropdown.selectOption(selectedBrands);
    await expect(multiSelectDropdown).toHaveValues(['nike', 'adidas', 'puma', 'levis']);

    //Select the new values 
    const newBrands = ['hm', 'uniqlo'];
    await multiSelectDropdown.selectOption(newBrands);
    await expect(multiSelectDropdown).toHaveValues(['hm', 'uniqlo']);
});