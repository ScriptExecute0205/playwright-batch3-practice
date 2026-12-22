import {test,expect} from '@playwright/test'

test ("validating checkbox",async({ page }) =>
{
 await page.goto ("https://www.playwrightautomation.com/practice.html");

 //validating checkbox is deselected by default
 const selectAll= page.getByTestId("checkbox-select-all");
 const days=[ 
      page.getByTestId("checkbox-sunday"),
      page.getByTestId("checkbox-monday"),
      page.getByTestId("checkbox-tuesday"),
      page.getByTestId("checkbox-wednesday"),
      page.getByTestId("checkbox-thursday"),
      page.getByTestId("checkbox-friday"),
      page.getByTestId("checkbox-saturday"),
     ]
await expect(selectAll).not.toBeChecked();

//use for of loop
for (const day of days)
{
    await expect(day).not.toBeChecked();
}

//validating for all checkbox is selected when we check select all
await selectAll.check();

await expect(selectAll).toBeChecked();

for(const day of days)
{
    await expect(day).toBeChecked();
}

//validating in case we have selected 1 day 
await days[0].uncheck();
for(const day of days.slice(0,1))
{
    await expect(day).toBeChecked();
 }

for(const day of days.slice(3))
{
    await expect(day).toBeChecked();
}
for(const day of days)
    {
await day.check();
}
await expect(selectAll).toBeChecked();
for(const day of days)
    {
        await expect(day).toBeChecked();
    }
//for of loop
//for(const variableName of arryName)
//{

//}
//slice//extract the portion of array
});


test("tutorialspoint", async({page}) =>
{
 await page.goto("https://www.tutorialspoint.com/selenium/practice/check-box.php");
 const mainLevel1 = page.locator("#c_bs_1");
 const mainLevel2 = page.locator("#c_bs_2");
 const subLevel1 = page.locator("#c_bf_1");
 const subLevel2 = page.locator("#c_bf_2");

 await page.locator(".plus").first().click();

 //validating empty checkbox
 await expect (mainLevel1).not.toBeChecked();
 await expect (subLevel1).not.toBeChecked();
 await expect (subLevel2).not.toBeChecked();

await subLevel1.click();
await page.waitForTimeout(5000);
//validating sublevel1 is checked and sublevel2,main level1 is not checked
await expect (mainLevel1).not.toBeChecked();
 await expect (subLevel1).toBeChecked();
await expect (subLevel2).not.toBeChecked();


//Validating main level 1
await subLevel2.click();
await expect (mainLevel1).toBeChecked();
 await expect (subLevel1).toBeChecked();
 await expect (subLevel2).toBeChecked();

});

test("validating skills field",async({page})=>
{
await page.goto("https://demo.automationtesting.in/Register.html");
const skillsDropDown = await page.locator("#Skills");

//validating empty field
await expect(skillsDropDown).toHaveValue("");

//validating with value
await skillsDropDown.selectOption("Java");
await expect(skillsDropDown).toHaveValue("Java");

//in case you have label use toHaveText
await skillsDropDown.selectOption({label:"Python"});
await expect(skillsDropDown).toHaveText("Python");

//

});
//dropdown -3-12-2026
////javascript, template literal, ${} - inserts the value of the variable
//filter method - playwright method, it narrows down the loator and give only the element matches the condition
 //toContainText - single text  or array of text values
test("validating languages",async({page})=>
{
await page.goto("https://demo.automationtesting.in/Register.html");
const multiselect = await page.locator("multi-select");
const languagedropdown = await page.locator("#msdd");
const dropdownOptions = await multiselect.locator(".ui-autocomplete");
const selectedOptions = await multiselect.locator("ui-autocomplete-multiselect");
await expect(languagedropdown).toBeVisible();
await expect(dropdownOptions).toBeHidden();
await languagedropdown.click();
await expect(dropdownOptions).toBeVisible();

const optionsCount = await page.locator(".ui-autocomplete li a");
const optionsCount1 = await optionsCount.count();
console.log(`Available language options are:${optionsCount1}`);
await expect(optionsCount1).toBeGreaterThan(0);
//
//validating if the dropdown as english
const englishOption = await dropdownOptions.filter({hasText:'English'});
await expect (englishOption).toHaveCount(1);

const chineseOption = await dropdownOptions.filter({hasText : 'Chinese'});
await expect(chineseOption).toHaveCount(0);

const danishOption = await dropdownOptions.filter({hasText:'Danish'});
const dutchOption = await dropdownOptions.filter({hasText:'Dutch'});

await englishOption.click();
await danishOption.click();
await dutchOption.click();

await expect(selectedOptions).toContainText(['English','Danish','Dutch']);
await expect(selectedOptions).toHaveCount(3);

const englishClose = await selectedOptions.locator("ui-icon ui-icon-close");
await selectedOptions.click();
await(selectedOptions).toHaveCount(2);

//close dutch
const danishClose = await selectedOptions.locator("ui-icon ui-icon-close");
await(danishClose).click();

const dutchClose = await selectedOptions.locator("ui-icon ui-icon-close");
await(dutchClose).click();
    
await expect(selectedOptions).toHaveCount(0);


});