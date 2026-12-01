import {test, expect} from '@playwright/test';

test('Inputboxvalidation', async({page})=>{

await page.goto("https://practice.rcvacademy.com/login")
const usernamefield = page.getByPlaceholder("Enter your username")
const password=   page.getByPlaceholder("Enter your password")
const errormsg=  page.getByText("Invalid credentials. Try admin / password.")

const signbutton = page.locator("#login-btn")

//fields to be empty
 expect (usernamefield).toBeEnabled
 expect (usernamefield).toBeEditable
 expect (password).toBeEnabled
 expect (password).toBeEditable
 expect (signbutton).toBeVisible

await expect(usernamefield).toHaveText('');
await expect (password).toHaveText('');
await signbutton.click();
await expect(errormsg).toHaveText("Invalid credentials. Try admin / password.");

//enter the values
await usernamefield.fill("admin");
await password.fill("password");
await signbutton.click();
await page.getByText("Login successful! Welcome, admin")

//Register
const register= await page.getByRole('link',{name:"Register here"})

await expect (register).toBeVisible();
await expect (register).toBeEnabled();
await register.click();


const fullname= page.getByTestId("fullname-input")
const emailAddress=page.getByTestId("email-input")
const phoneNumber=page.getByTestId("phone-input")
const userNamee=page.getByTestId("reg-username-input")
const passwrd=page.getByTestId("reg-password-input")
const confitrmPwd=page.getByTestId("confirm-password-input")

const maleRB=page.getByTestId("gender-male")
const femaleRB=page.getByTestId("gender-female")
const otherRB=page.getByTestId("gender-female")


await expect (fullname).toHaveValue('');
await expect (emailAddress).toHaveValue('');
await expect (phoneNumber).toHaveValue('');
await expect (userNamee).toHaveValue('');
await expect (passwrd).toHaveValue('');
await expect (confitrmPwd).toHaveValue('');

await fullname.fill("RachelP");
await emailAddress.fill("rachel291090@gmail.com")
await phoneNumber.fill("1234567890")
await userNamee.fill("rachp")
await passwrd.fill("playwright@test")
await confitrmPwd.fill("playwright@test")

const enteredFullname= await fullname.inputValue();
const enteredEmailAddress= await emailAddress.inputValue();
const enteredPhoneNumber= await phoneNumber.inputValue();
const enteredUserNamee=await userNamee.inputValue();
const enteredPasswrd=await passwrd.inputValue();
const enteredConftrmPwd=await confitrmPwd.inputValue();


expect (enteredFullname).toBe("RachelP");
expect (enteredEmailAddress).toBe("rachel291090@gmail.com");
expect (enteredPhoneNumber).toBe("1234567890");
expect (enteredUserNamee).toBe("rachp");
expect (enteredPasswrd).toBe("playwright@test");
expect (enteredConftrmPwd).toBe("playwright@test");


await expect (maleRB).not.toBeChecked();
await expect (femaleRB).not.toBeChecked();
await expect (otherRB).not.toBeChecked();




//await expect (fullname).toBeEnabled();
//await expect (fullname).toBeEditable();

//await expect (maleRB).toBeChecked();
//await expect (femaleRB).toBeChecked();
//await expect (otherRB).toBeChecked();






});