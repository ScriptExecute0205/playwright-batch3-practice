//tables - 
//table - complete
//thead- table header
//tbody- table body
//tr- table row
//td- table data
//tfoot - table footer


import{ test, expect} from '@playwright/test'

test("validate table in letcode2",async({page})=>
{

    await page.goto("https://letcode.in/table");
    const table = page.locator("#simpletable");
    const header = table.locator("thead");
    const body = table.locator("tbody");
    const row = body.locator("tr");

    //validate yashwant email
    const yashwantRow = row.filter({hasText:"Yashwanth"});
    const yashEmail = yashwantRow.locator("td").nth(2);
    await expect(yashEmail).toHaveText('yashwanth@letcode.in');

    //validate the checkbox
    const yashwanthCheckbox= yashwantRow.getByRole('checkbox');
    await expect(yashwanthCheckbox).toBeEnabled();
    await yashwanthCheckbox.check();
    await expect(yashwanthCheckbox).toBeChecked();

  const koushikRow = row.filter ({hasText:"Koushik"});
  const koushikcheckbox = koushikRow.getByRole("checkbox");
  await expect(koushikcheckbox).not.toBeChecked();

 const ironRow = row.filter({hasText:"Iron"});
 const ironCheckbox = ironRow.getByRole("checkbox");
 await expect(ironCheckbox).not.toBeChecked();




});


test("validate table2",async({page})=>
{
 await page.goto("https://practicetestautomation.com/practice-test-table/");
 const table = page.locator("#courses_table");
await expect(table).toBeVisible();
await page.getByLabel("Beginner").check();
 await page.getByLabel("Intermediate").uncheck();
 await page.getByLabel("Advanced").uncheck();
 const visibleRows = table.locator("tbody tr:visible");
const levelCells = visibleRows.locator('td[data-col="level"]');
await expect(levelCells).toContainText("Beginner");
await expect(levelCells).not.toHaveCount(0);
const nonlevelCells = levelCells.filter({hasNotText: /^Beginner$/});
await expect(nonlevelCells).toHaveCount(0);

    
}
)
//15-12-2026
test("validate filter Java and Beginner",async({page})=>
{
 await page.goto("https://practicetestautomation.com/practice-test-table/");
 await page.getByLabel("Java").click();


 await page.getByLabel("Intermediate").uncheck();
 await page.getByLabel("Advanced").uncheck();

 const table =  page.locator("#courses_table");
 await expect(table).toBeVisible();

 const visibleRows = table.locator("tbody tr:visible");
 //const languageCells = visisbleRows.locator("tboday tr:nth-child(3)");
 const languageCells = visibleRows.locator('td[data-col="language"]');
 await page.waitForTimeout(5000);
 console.log(languageCells);
 //await expect(languageCells).toContainText("Jav");
 //await expect(languageCells).not.toHaveCount(0);

 const nonJaveCells = languageCells.filter({hasNotText:/^Java$/});
 await expect(nonJaveCells).toHaveCount(0);

 //^- text should start Here
 //$ - should end here

 //validating level column with beginner
 const levelcells = visibleRows.locator('[data-col="level"]');
 //await expect(levelcells).toContainText("Beginner");
 //await expect(levelcells).toHaveCount(0);
 const nonlevelcells = levelcells.filter({hasNotText:/^beginner$/});
 await expect(nonJaveCells).toHaveCount(0);


});

//15/12/2026
test("validating min enrollments 10,000",async({page})=>
{
  await page.goto("https://practicetestautomation.com/practice-test-table/");

  const enrollmentAny = page.getByRole('button',{  name:'Any'});
  const option1 = page.getByRole("option", { name: "10,000+" });
  const table =  page.locator("#courses_table");
  const visibleRows = table.locator("tbody tr:visible");
  const enrollment = visibleRows.locator('td[data-col="enrollments"]');


  //selecting 10,000 option
  await enrollmentAny.click();
  await page.waitForTimeout(5000);
  await option1.click();

  //table
  await expect(table).toBeVisible();
  const enrollmentCells = await enrollment.allTextContents();
  console.log(enrollmentCells);

  //convert to number
 const enrollments = enrollmentCells.map(value => Number(value?.trim()));
 console.log(enrollments);
 expect(enrollments.every( a => a >=10000)).toBe(true);

 //every used for array
});

//15/12/2026
test ("validating python and begineer for 10000",async({page})=>
  {
     await page.goto ("https://practicetestautomation.com/practice-test-table/");
     const python = page.getByLabel("Python");
     const options = page.getByRole('option',{name :"5,000+"});
     const table = page.locator("#courses_table");
     const tableBody = table.locator("tbody tr:visible")
     const enrollment = tableBody.locator('td[data-col="enrollments"]');


     //uncheck other options and select Any:
     await page.getByLabel("Intermediate").uncheck();
     await page.getByLabel("Advanced").uncheck();
     await python.click();
     await options.click();
     await options.click();
     await page.waitForTimeout(3000);
     await expect(table).toBeVisible();

     await expect(table).toBeVisible();
     const enrollmentCells = await enrollment.allTextContents();
     console.log(enrollmentCells);

     //convert to number and validate each row
     const enrollments = enrollmentCells.map(value => Number(value?.trim()));
     console.log(enrollments);
     expect(enrollments.every( a => a >=10000)).toBe(true);

})

//15/12/2026
test ("No results",async({page})=>
  {
     await page.goto ("https://practicetestautomation.com/practice-test-table/");
     const python = page.getByLabel("Python");
     const options = page.getByRole('option',{name :"50,000+"});
     const text = page.locator("#noData");
     await expect(text).toHaveText("No matching courses.");
         
  });
//16/12/2026
  test ("sorting",async({page})=>{
 await page.goto("https://practicetestautomation.com/practice-test-table/");
 const table = page.locator("#courses_table");
 const sortByfield = page.locator("#sortBy");
 await sortByfield.selectOption("Course Name");
 const courseRows = table.locator("tbody tr:visible");
 const coursecells = courseRows.locator('td[data-col="course"]');
 const courseNames = await coursecells.allTextContents();
 console.log(courseNames);
 //sort alphabets
 expect(courseNames).toEqual([...courseNames].sort((a,b)=>a.localeCompare(b)));


  });

  
  //18/12/2026
   test ("validate vinthqaacademy row",async({page})=>
  {
 await page.goto("https://vinothqaacademy.com/webtable/");
 await page.waitForTimeout(1000);
 const name = page.locator("#nameInput");
 const role = page.locator("#roleInput");
 const email = page.locator("#emailInput");
 const location = page.locator("#locationInput");
 const department = page.locator("#departmentInput");
 const addRow = page.getByRole('button',{name:'Add Row'});
 const table = page.locator("#myTable");
 const tablerow = table.locator("tbody tr");
 const deleterow = page.getByRole('button',{name:"Delete Selected Rows"});
 const name1 = "Radhika";
  //add new data
  await name.fill(name1);
  await role.fill("Senior test analyst");
  await email.fill("radhika.srinivas@gmail.com");
  await location.fill("Bangalore");
  await department.fill("Testing");
 
  //click add row
  await addRow.click();
  await page.waitForTimeout(3000);
  
  //validate the new row
  const newCells = tablerow.locator('td').nth(2);
  const newRow = tablerow.filter({hasText:"Radhika"});
  await expect(newRow).toHaveCount(1);
  await expect(newRow.locator("td").nth(1)).toHaveText(name1);  

  //check the new row
  const checkbox = newRow.locator("td").locator('input[type="checkbox"]');
  await checkbox.check();

  //delete row
  await deleterow.click();   
  await page.waitForTimeout(3000);
  await expect(newRow).toHaveCount(0);

  });
