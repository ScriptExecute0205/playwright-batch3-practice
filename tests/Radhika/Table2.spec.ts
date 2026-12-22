import{test,expect} from "@playwright/test"


//21-12-2026
test("validate pagenavigation",async({page})=>
{
  await page.goto ("https://playwrightlab.github.io/");
  const table = page.getByTestId("data-table");
  const previous =page.getByTestId("page-prev");
  const next = page.getByTestId("page-next");
  const page1 = page.getByTestId("page-1");
  const page2 = page.getByTestId("page-2");
  const page3 = page.getByTestId("page-3");
 
  //validate page1
  await page1.click();
  await page1.highlight();
  await expect(previous).toBeDisabled();
  await expect(next).toBeEnabled();

  //click page2
  await page2.click();
  await expect (previous).toBeEnabled();
  await expect(next).toBeEnabled();

     //click page3
  await page3.click();
  await expect (previous).toBeEnabled();
  await expect(next).toBeDisabled();

});

//21-12-2026
test("Edit and Delete playwrightlab",async({page})=>
  
{
  await page.goto ("https://playwrightlab.github.io/");
  const table = page.getByTestId("data-table");
  await table.highlight();

  //cell = td used in tables
 // const row = table.locator('tr').filter({has :page.getByRole('cell',{name :'Alice Johnson',exact:true}),});
  const row = table.locator('tr').filter({hasText:'Alice'});
  await expect(row).toHaveCount(1);
  await expect(row).toContainText("alice@example.com")
  await row.getByTestId("edit-1").click();
  await page.waitForTimeout(2000);

  //click on edit option and replace
const modal = page.getByTestId("modal");
const editTitle = page.getByTestId("modal-title");
const nameEdit = page.getByTestId("edit-name-input");
const emailEdit = page.getByTestId("edit-email-input");
const cancel = page.getByTestId("modal-cancel");
const confirm = page.getByTestId("modal-confirm");

await expect(modal).toBeVisible();
await expect(editTitle).toHaveText("Edit User");
await expect(cancel).toBeVisible();
await expect(confirm).toBeVisible();
await nameEdit.clear();
await nameEdit.fill("Alice Robert");
await emailEdit.clear();
await emailEdit.fill("Robert@example.com");
await confirm.click();

//validate updated row
const updatedRow = table.locator("tr").filter({hasText: 'Alice Robert'});
await expect(updatedRow).toHaveCount(1);


//Delete
await updatedRow.getByTestId("delete-1").click();
await expect(updatedRow).toHaveCount(0);


});
//21-12-2026
test("pagination whileloop",async({page})=>{

 await page.goto ("https://playwrightlab.github.io/");
  const table = page.getByTestId("data-table");
  const rows = table.getByTestId("table-body").locator("tr")
  const previousButton =page.getByTestId("page-prev");
  const next = page.getByTestId("page-next");
  
  while(await next.isDisabled())// untill the condition is true it excutes
  {
    await next.click();
    await expect (rows).toHaveCount(5);

  }

   while(await previousButton.isEnabled())
  {
    await previousButton.click();
    await expect (rows).toHaveCount(5);

  }

});

test ("Inline editable table sum",async({page})=>
{
  await page.goto ("https://playwrightlab.github.io/");
  const table = page.getByTestId('editable-table');
  const totalcells = page.locator("[data-testid*=edit-total-]");
  //or const tablecells = page.locator(".data-table.editable-table tbody tr td:nth-child(4)");
  //when the id is unique css selctors and use star
  const grandTotal = page.getByTestId("grand-total");
  const totals = await totalcells.allTextContents();
  console.log(grandTotal);
  console.log(totalcells);

  const actualTotal = totals.map(total=>Number(total.replace(/[$,]/g,"").trim()));
  console.log(actualTotal)
  const calculatedTotal = actualTotal.reduce((sum,total)=>sum+total,0);
  const grandToTalText = await grandTotal.textContent();
  await expect(grandToTalText).toContain("$");
  const actualGrandTotal = Number(grandToTalText.replace(/[$,]/g,"").trim());

  await expect(calculatedTotal).toBe(actualGrandTotal);



});