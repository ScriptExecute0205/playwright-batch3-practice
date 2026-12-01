import { test, expect } from '@playwright/test';

test('Verify the radio buttons if disabled', async ({ page }) => {
    const yesRadioButton = page.locator('.form-check-input[value="igottwo"]');
    const noRadioButton = page.locator('.form-check-input[value="option3"]');
    const validateMessage = page.locator('#check.hide');
    //const validationMessage = page.getByText('You have checked');

    await page.goto('https://www.tutorialspoint.com/selenium/practice/radio-button.php');

    await expect(noRadioButton).toBeDisabled();

    await yesRadioButton.click();

    //await expect(validationMessage).toBeVisible();

    await expect(validateMessage).toHaveText('You have checked Yes');
})