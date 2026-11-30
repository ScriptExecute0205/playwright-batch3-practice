import { test, expect } from '@playwright/test';

test('Validate the page title, site logo', async ({ page }) => {
    const siteLogo = page.locator('.header-logo-img');
    const siteLogo1 = page.getByAltText('Software Testing Mentor');

    await page.goto('https://practice.rcvacademy.com/register');

    //Vrify that Site Logo is visible
    await expect(siteLogo).toBeVisible();

    //Verify the page title
    await expect(page).toHaveTitle('Automation Practice Website | Software Testing Mentor & RCV Academy');

});

test('Validate the social media links, fields- Inputbox, radio button, checkbox', async ({ page }) => {
    const linkedInLink = page.locator("a[href*='linkedin']");
    const headerLinkedInLink = page.getByTestId('header-linkedin');
    const instaLink = page.locator("a[href*='instagram']");
    const headerInstaLink = page.getByTestId('header-instagram');
    const fullName = page.getByTestId('fullname-input');
    const successMessage = page.getByTestId('register-message');
    const maleRadioButton = page.getByTestId('gender-male');
    const femaleRadioButton = page.getByTestId('gender-female');
    const otherGenderRadioButton = page.getByTestId('gender-other');
    const termsCheckbox = page.getByTestId('terms-checkbox');
    const createButton = page.getByTestId('register-submit');
    const createButton1= page.getByRole('button', {name : 'Register'});

    await page.goto('https://practice.rcvacademy.com/register');

    //Validate the LinkedIn link
    await expect(headerLinkedInLink).toBeVisible();
    await expect(headerLinkedInLink).toBeEnabled();

    //Validate the instagram link
    await expect(headerInstaLink).toBeVisible();
    await expect(headerInstaLink).toBeEnabled();

    //Validat the Full name input field
    await expect(fullName).toBeEnabled();
    await expect(fullName).toBeVisible();
    await expect(fullName).toBeEditable();
    await fullName.fill('John Doe');

    //Verify radio button are unchecked by default
    await expect(maleRadioButton).not.toBeChecked();
    await expect(femaleRadioButton).toBeChecked({ checked: false });
    await expect(otherGenderRadioButton).not.toBeChecked();

    await maleRadioButton.check();
    await femaleRadioButton.check();

    //Validate the terms checkbox
    await expect(termsCheckbox).toBeEnabled();
    await expect(termsCheckbox).toBeVisible();

    //Select the checkbox
    await termsCheckbox.click();

    //Validate the Create Account button
    await expect(createButton1).toBeVisible();
    await expect(createButton1).toBeEnabled();

    //Click on create account button
    await createButton.click();

    //Valdiate the success message displayed
    expect(successMessage.getByText).toBe('Registration successful!');
    await expect(successMessage).toHaveText('Registration successful');
});