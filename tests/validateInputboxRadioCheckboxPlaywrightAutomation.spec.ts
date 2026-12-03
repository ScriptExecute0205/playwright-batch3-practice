import { test, expect } from '@playwright/test'

test('Validate the input field, submit, reset button functionality', async ({ page }) => {
    //Locators
    const nameInputField = page.getByTestId('input-name');
    const emailInputField = page.getByTestId('input-email');
    const addressInputField = page.getByTestId('input-address');
    const submitButton = page.getByTestId('btn-submit-text-inputs');
    const resetButton = page.getByTestId('btn-reset-text-inputs');
    const successMessage = page.getByTestId('text-inputs-status');

    await page.goto('https://www.playwrightautomation.com/practice.html');

    //Verify that by default fields are empty
    //toHaveValue('') - it fetches the current value inside an input field, '' - empty string
    await expect(nameInputField).toHaveValue('');
    await expect(emailInputField).toHaveValue('');
    await expect(addressInputField).toHaveValue('');

    //Enter the values in the input field
    await nameInputField.fill('Script n Execute');
    await emailInputField.fill('test@abc.com');
    await addressInputField.fill('Pune MH');

    await submitButton.click();
    //Validate the Success Message on Submit
    await expect(successMessage).toHaveText('submitted');

    //Fetch the input value from input field 
    //inputValue() - Fetches the value from the input field
    const enteredName = await nameInputField.inputValue();
    const enteredEmail = await emailInputField.inputValue();
    const enteredAddress = await addressInputField.inputValue();

    //Print the values 
    console.log('Entered name:', enteredName);
    console.log('Entered email:', enteredEmail);
    console.log('Entered Addres:', enteredAddress);

    //Validate the fetched values
    expect(enteredName).toBe('Script n Execute');
    expect(enteredEmail).toBe('test@abc.com');
    expect(enteredAddress).toBe('Pune MH');

    //Click on Reset button
    await resetButton.click();

    //Validate the values of the input fields after reset
    await expect(nameInputField).toHaveValue('');
    await expect(emailInputField).toHaveValue('');
    await expect(addressInputField).toHaveValue('');
});

test('Verify the validation message when required fields are blank', async ({ page }) => {
    //Locators
    const nameInputField = page.getByTestId('input-name');
    const emailInputField = page.getByTestId('input-email');
    const addressInputField = page.getByTestId('input-address');
    const submitButton = page.getByTestId('btn-submit-text-inputs');
    const resetButton = page.getByTestId('btn-reset-text-inputs');

    const nameFieldError = page.getByTestId('error-name');
    const emailFieldError = page.getByTestId('error-email');
    const addressFieldError = page.getByTestId('error-address');

    const validationMessage = page.getByTestId('text-inputs-status');

    await page.goto('https://www.playwrightautomation.com/practice.html');

    //Validate the name field error when kept it blank
    await emailInputField.clear();
    await emailInputField.fill('test@abc.com');
    await addressInputField.clear();
    await addressInputField.fill('Pune MH');
    await submitButton.click()
    await expect(nameFieldError).toHaveText('Name is required.');

    //Validate the email field error when kept it blank
    await resetButton.click();
    await nameInputField.fill('Swapnil');
    await addressInputField.fill('Pune MH');
    await submitButton.click();
    await expect(emailFieldError).toHaveText('Email is required.');

    //Validate the address field error when kept it blank
    await resetButton.click();
    await nameInputField.fill('Swapnil');
    await emailInputField.fill('test@abc.com');
    await submitButton.click();
    await expect(addressFieldError).toHaveText('Address is required.');

    //Validate the invalid message for text input status displayed on Submit
    await expect(validationMessage).toHaveText('invalid');
});

test('Validation for radio buttons', async ({ page }) => {
    const maleRadioButton = page.getByTestId('radio-male');
    const femaleRadioButton = page.getByTestId('radio-female');
    const nonbinaryRadioButton = page.getByTestId('radio-nonbinary');

    await page.goto('https://www.playwrightautomation.com/practice.html');

    //Verify that all radio buttons are unchecked by default
    await expect(maleRadioButton).not.toBeChecked();
    await expect(femaleRadioButton).toBeChecked({ checked: false });
    await expect(nonbinaryRadioButton).not.toBeChecked();

    //check the male radio button
    await expect(maleRadioButton).toBeEnabled();
    await maleRadioButton.check();
    await expect(maleRadioButton).toBeChecked();
    await expect(femaleRadioButton).not.toBeChecked();
    await expect(nonbinaryRadioButton).toBeChecked({ checked: false })

    //check the female radio button
    await expect(femaleRadioButton).toBeEnabled();
    await femaleRadioButton.check();
    await expect(femaleRadioButton).toBeChecked();
    await expect(maleRadioButton).not.toBeChecked();
    await expect(nonbinaryRadioButton).not.toBeChecked();

    //check the non-binary radio button
    await expect(nonbinaryRadioButton).toBeEnabled();
    await nonbinaryRadioButton.check();
    await expect(nonbinaryRadioButton).toBeChecked();
    await expect(maleRadioButton).not.toBeChecked();
    await expect(femaleRadioButton).not.toBeChecked();
});

test('Validate the checkbox', async({ page })=> {
    const selectAllCheckbox = page.getByTestId('checkbox-select-all');
    const days =[
      page.getByTestId('checkbox-sunday'),
      page.getByTestId('checkbox-monday'),
      page.getByTestId('checkbox-tuesday'),
      page.getByTestId('checkbox-wednesday'),
      page.getByTestId('checkbox-thursday'),
      page.getByTestId('checkbox-friday'),
      page.getByTestId('checkbox-saturday'),
    ]
});