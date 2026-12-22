import{test,expect} from '@playwright/test'


// radio button 07/12/2026
test("validating testautomation page",async({page})=>
{
 await page.goto("https://demo.testautomationtv.com/lists-dropdowns");
 //const citySelectionDropdown = page.getByPlaceholder("Type to search cities...");
 //await citySelectionDropdown.fill("dubai");
 //const favoriteColour = page.locator("#favorite-color");
 //for dropdown if we have select tag we can use combobox when we have aria label
 const favoriteColour = page.getByRole('combobox',{name :'Select your favorite color'});
 await favoriteColour.selectOption("red");
 await expect(favoriteColour).toHaveValue("red");

}

)

// radio button 07/12/2026
test("expand testing dropdown", async({page})=>
{

 await page.goto("https://practice.expandtesting.com/dropdown");
 const dropdown = await page.locator("#dropdown");
 const options = await page.locator(".col-md-6");
 const countrydropdown = await page.locator("#country");

//Option
 await expect(dropdown).toBeVisible();
 await dropdown.selectOption({label:"Option 1"});
 await expect(dropdown).toHaveValue("1");
 const count1 = await options.count();
 console.log(`options count are:${count1}`);

 //country 
 await expect(countrydropdown).toBeVisible();
 await countrydropdown.selectOption("AF");
 await countrydropdown.selectOption({label:"Aland Islands"});

 await expect(countrydropdown).toHaveValue("AX");

}

)

//7-12-2026 dropdown
test("validating dropdown country field",async({page})=>
{

 await page.goto("https://playwrightlab.github.io/");
const countryDropdown= page.getByTestId("select-country");
await countryDropdown.scrollIntoViewIfNeeded();
await countryDropdown.highlight();
await countryDropdown.selectOption("us");
await expect(countryDropdown).toHaveValue("us");
await page.waitForTimeout(5000);
const newcountry = countryDropdown.filter({hasText: "Canada"});
await newcountry.selectOption("ca");
await expect(countryDropdown).toHaveValue("ca");
await page.waitForTimeout(5000);
});


//08/12/2016
test("validating testautomationdropdown", async({page})=>
{
 await page.goto("https://demo.testautomationtv.com/lists-dropdowns");
 const cityInput = page.locator("#city-selection");
 await cityInput.click();


 //const cityOptions = page.locator("#cities-datalist option");
 //or chaining
const cityList = page.locator("#cities-datalist");
const cityOptions = cityList.locator("option");

//log count and validate
const count = cityOptions.count();
console.log(count);
await expect(cityOptions).toHaveCount(12);

//get the cities names
const allCities= cityOptions.allTextContents();
console.log(allCities);

const parisOption = cityOptions.filter({hasText :"Paris, France"});
await expect(parisOption).toHaveCount(1);

const parisValue = await parisOption.getAttribute("value");

await cityInput.fill(parisValue ?? 'paris');

await expect(cityInput).toHaveValue('Paris');
await cityInput.clear();

//validating for usa

const usaOption = cityOptions.filter({hasText : "New York, USA"});
await expect(usaOption).toHaveCount(1);

const usaValue = await usaOption.getAttribute("value");
await cityInput.fill(usaValue ?? "");
await expect(cityInput).toHaveValue('New York');


//dubai

const dubaiOption= cityOptions.filter({hasText : "Dubai, UAE"});
await expect(dubaiOption).toHaveCount(1);

const dubaiValue = await dubaiOption.getAttribute("value");
await cityInput.fill(dubaiValue ?? "");

expect(cityInput).toHaveValue("Dubai");
await page.waitForTimeout(10000);
})