import { test, expect } from '@playwright/test';

test('Student registration form', async ({ page }) => {
    const formName= page.getByText('Student Registration Form');
    const firstNameInputField= page.getByPlaceholder('First Name');
    const emailInputField= page.getByPlaceholder('name@example.com');

    await page.goto('https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php');

    await expect(page).toHaveTitle('Selenium Practice - Student Registration Form');

    await expect(formName).toBeVisible();

    //Enter the First Name
    await firstNameInputField.fill('Test');

    //Enter the Email
    await emailInputField.fill('test@abc.com');

    //Radio Buttons
         
});