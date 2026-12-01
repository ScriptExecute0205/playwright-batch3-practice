import { test, expect } from '@playwright/test';

test('Validate the checkbox', async ({ page }) => {
    const plusButton= page.locator('.plus').first();
    const mainLevelCheckbox =  page.locator('#c_bs_1');
    const subLevel1Checkbox = page.locator('#c_bf_1');
    const subLevel2Checkbox = page.locator('#c_bf_2');

    await page.goto('https://www.tutorialspoint.com/selenium/practice/check-box.php');

    //Validate by default checkboxes are unchecked
    await expect(plusButton).toBeVisible();
    await expect(mainLevelCheckbox).not.toBeChecked();
    await expect(subLevel1Checkbox).not.toBeChecked();
    await expect(subLevel2Checkbox).not.toBeChecked();

    //click on plus button & check whether sublevel 1 & 2 checkboxes visible
    await plusButton.click();
    await expect(subLevel1Checkbox).toBeVisible();
    await expect(subLevel2Checkbox).toBeVisible();

    //Select Main Level checkbox and validate sublevel 1 & 2 are selected
    await mainLevelCheckbox.check();
    await expect(subLevel1Checkbox).toBeVisible();
    await expect(subLevel2Checkbox).toBeVisible();

    //Unselect the sub level 2 checkbox and validate main level checkbox unchecked
    await subLevel2Checkbox.uncheck();
    await expect(subLevel2Checkbox).not.toBeChecked();
    await expect(mainLevelCheckbox).not.toBeChecked();
});