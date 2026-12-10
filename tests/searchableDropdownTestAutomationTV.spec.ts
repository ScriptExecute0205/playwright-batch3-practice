import { test, expect } from '@playwright/test';

test('Searchable Dropdown Practice', async ({ page }) => {
    const citySelectionInput = page.getByPlaceholder('Type to search cities...');
    //const citySelectionInput = page.getByLabel('City Selection');
    //const cityOptions= page.locator('#cities-datalist option');
    //const citySelectionInput = page.getByRole('textbox',{name:'Search and select a city'});

    //Using chaining locator
    const cityList = page.locator('#cities-datalist');
    const cityOptions = cityList.locator('option');

    await page.goto('https://demo.testautomationtv.com/lists-dropdowns');

    //Click on dropdown
    await citySelectionInput.click();

    //get the count
    const cityCount = await cityOptions.count();
    console.log(cityCount);

    //Validate the count
    await expect(cityOptions).toHaveCount(12);

    //Get the city Names
    const cityNames = await cityOptions.allTextContents();
    console.log(cityNames);

    //Select Paris option
    const parisOption = cityOptions.filter({ hasText: 'Paris, France' });
    await expect(parisOption).toHaveCount(1);

    const mumbaiOption = cityOptions.filter({ hasText: 'Mumbai, India' });
    await expect(mumbaiOption).toHaveCount(1);

    const parisValue = await parisOption.getAttribute('value');

    await citySelectionInput.fill(parisValue ?? '');

    await expect(citySelectionInput).toHaveValue('Paris');

    await citySelectionInput.clear();
});

