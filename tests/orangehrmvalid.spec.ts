import {test, expect} from '@playwright/test';

test('validation', async({page})=>{

   //Navigate to URL
   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
   //validate the page title
   await expect(page).toHaveTitle("OrangeHRM");
   //vaidate the company logo
  const logoimage=page.getByRole('img', {name:"company-branding"})
  await expect(logoimage).toBeVisible();

  //validate username field

  const usernameField =page.getByPlaceholder("Username")
 await usernameField.fill("Admin");
  await expect(usernameField).toBeVisible();
  await expect(usernameField).toBeEnabled();
  await expect(usernameField).toBeEditable();
  
  //validate password Field

  const passwordField= page.getByPlaceholder("Password");
  await passwordField.fill("admin123");
   await expect(passwordField).toBeVisible();
   await expect(passwordField).toBeEnabled();
   await expect(passwordField).toBeEditable();   

 //validate loginbutton

 const loginButton=page.getByRole('button', {name:"Login"});

 await expect(loginButton).toBeVisible();
 await expect(loginButton).toBeEnabled();
  await loginButton.click();
});

  //validate forgotpwdlink

  test('Validate Forgot password Link', async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    const forgotpwd= await page.getByText('Forgot your password?');
    await expect(forgotpwd).toBeVisible();
    await expect(forgotpwd).toBeEnabled();


    //Validate the Login Text

    const loginText= await page.locator('.oxd-text.oxd-text--h5');
    await expect (loginText).toBeVisible();
    await expect (loginText).toBeEnabled();
    await expect (loginText).toHaveText("Login");

    ///Fetch the text using textContent()

    const text= await loginText.textContent();
    console.log('Fetched text is: ',text);
    expect(text?. trim ()).toBe("Login");
    expect (text?. trim ()).toContain("Login");

//? - optional chaining -  allow to access the value
//Validate the OrangeHRM OS text

const copyRightText= page.getByText ("OrangeHRM OS 5.9");
await expect(copyRightText).toContainText("OrangeHRM");

const text1= await copyRightText.textContent();
const copyRightText1= await page.getByText("OrangeHRM OS 5.9").textContent();
console.log(copyRightText1);
expect (copyRightText1).toContain("OrangeHRM OS")












 

//.oxd-text.oxd-text--h5


   
});


