import { test, expect } from '@playwright/test';

test('Validate Inputbox, Radio button, Checkbox for Demo Automation Testing Site', async ({ page }) => {
    //Locators 
    const firstNameInputField = page.getByPlaceholder('First Name');
    const firstNameInputField1 = page.locator('input[ng-model="FirstName"]');
    const lastNameInputField = page.getByPlaceholder('Last Name');
    const lastNameInputField1 = page.locator('input[ng-model="LastName"]');
    //Using Attribute selector
    const addressInputField = page.locator('textarea[ng-model="Adress"]');
    const emailAddressInputField = page.locator("input[ng-model='EmailAdress']");
    const phoneNumberInputField = page.locator('input[ng-model="Phone"]');
    const maleRadioButton = page.getByRole('radio', { name: 'Male', exact: true });
    const maleRadioButton1 = page.locator('input[value="Male"]');
    const femaleRadioButton = page.locator("input[value='FeMale']");
    const submitButton = page.getByRole('button', { name: 'Submit' });
    const checkboxHobbies = page.locator('input#checkbox1');
    const refreshButton = page.getByRole('button', { name: 'Refresh' });
    const copyrightText = page.getByTitle('Sakinalium Demo Site');

    //Navigate to Web App URL
    await page.goto('https://demo.automationtesting.in/Register.html');

    await expect(page).toHaveTitle('Register');

    //Validate copyright text
    await expect(copyrightText).toContainText(/Automation Testing/);

    //Enter the First Name
    await firstNameInputField1.clear();
    await firstNameInputField1.fill('Test');

    //Enter the Last name
    await lastNameInputField1.clear();
    await lastNameInputField1.fill('User');

    //Enter the Address
    await addressInputField.clear()
    await addressInputField.fill('Delhi');

    //Enter the Email ID
    await emailAddressInputField.fill('test@abc.com')

    //Enter the phone number
    await phoneNumberInputField.fill('9056665376');

    await expect(maleRadioButton).toBeEnabled();
    await expect(maleRadioButton).not.toBeChecked();
    await expect(femaleRadioButton).toBeEnabled();
    await expect(femaleRadioButton).not.toBeChecked();
    //Check the Male radio button
    await maleRadioButton.check();
    await expect(maleRadioButton).toBeChecked();

    //Check the Female radio button
    await femaleRadioButton.check();
    await expect(femaleRadioButton).toBeChecked();

    //Select the Cricket checkbox
    await expect(checkboxHobbies).toBeEnabled();
    await checkboxHobbies.click();

    //click on Submit button
    await expect(submitButton).toBeEnabled();
    await expect(submitButton).toBeVisible();
    await submitButton.dispatchEvent('click');
    await submitButton.dispatchEvent('click');

    //Click on Refresh button
    await refreshButton.dispatchEvent('click');
    await refreshButton.dispatchEvent('click');

    await expect(firstNameInputField1).toHaveValue('');
    await expect(lastNameInputField1).toHaveValue('');
});

test('Validate the message displayed for required fields', async ({ page }) => {
    //Locators
    const submitButton = page.getByRole('button', { name: 'Submit' });
    const firstNameTextbox = page.getByRole('textbox', { name: 'First Name' });
    const lastNameTextbox = page.getByRole('textbox', { name: 'Last Name' });
    const emailIdInputField = page.locator("input[ng-model='EmailAdress']");
    const linkedInLink = page.locator("a[href*='linkedin']");
    const twitterLink = page.locator("a[href*='twitter']");
    const facebookLink = page.locator("a[href*='facebook']");
    const googlePlusLink = page.locator("a[href*='google']");
    const youtubeLink = page.locator("a[href*='youtube']");

    await page.goto('https://demo.automationtesting.in/Register.html');
    await firstNameTextbox.fill('Test');
    await firstNameTextbox.clear();
    await submitButton.dispatchEvent('click');
    await firstNameTextbox.fill('Test');
    await firstNameTextbox.clear();
    await submitButton.dispatchEvent('click');

    //Validate the First name as required field
    await expect(firstNameTextbox).toHaveClass(/ng-invalid-required/);

    await firstNameTextbox.fill('Test');
    await submitButton.dispatchEvent('click');
    await submitButton.dispatchEvent('click');
    //Validate Last name as required field
    await expect(lastNameTextbox).toHaveClass(/ng-invalid-required/);

    await firstNameTextbox.clear();
    await firstNameTextbox.fill('Test');

    await lastNameTextbox.clear();
    await lastNameTextbox.fill('User');

    await submitButton.dispatchEvent('click');
    await submitButton.dispatchEvent('click');

    //Validate the Address as required field
    await expect(emailIdInputField).toHaveClass(/ng-invalid-required/);

    //Validate the social media links
    await expect(facebookLink).toBeVisible();
    await expect(facebookLink).toBeEnabled();

    await expect(twitterLink).toBeVisible();
    await expect(twitterLink).toBeEnabled();

    await expect(linkedInLink).toBeVisible();
    await expect(linkedInLink).toBeEnabled();

    await expect(googlePlusLink).toBeVisible();
    await expect(googlePlusLink).toBeEnabled();

    await expect(youtubeLink).toBeVisible();
    await expect(youtubeLink).toBeEnabled();
});