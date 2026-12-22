import{test,expect} from "@playwright/test"

test("upload single file",async({page})=>
    {
    //locator.setInputFiles();
   // input type = "file". when we have the tag file
await page.goto("https://practice.expandtesting.com/upload");
const fileInput = page.getByTestId("file-input");
const uploadBtn = page.getByTestId("file-submit");
const uploadedFile = page.locator("#uploaded-files");
 
const filePath = "test-data/Radhika_Srinivas_TeamLead_Resume.pdf";
await fileInput.setInputFiles(filePath);
await expect(fileInput).toHaveValue(/Radhika_Srinivas_TeamLead_Resume.pdf/);
await uploadBtn.click();
await expect(uploadedFile).toContainText("Radhika");
});

//drop
//locator.drop({ files: "path"});
test("drag and drop",async({page})=>{

await page.goto("https://playwrightlab.github.io/");
const uploadZone = page.getByTestId("upload-zone");
const uploadfile = page.locator(".file-item");
const uploadfile2 = page.getByTestId("remove-_White and Black Minimalist Professional Accountant Resume.pdf");

const filePath = "test-data/Radhika_Srinivas_TeamLead_Resume.pdf";
const docFilePath = "test-data/_White and Black Minimalist Professional Accountant Resume.pdf";

await uploadZone.drop({files: filePath});
await uploadZone.drop({files: docFilePath});

const remove1 = uploadfile.filter({ hasText: 'Radhika_Srinivas_TeamLead_Resume.pdf' }).getByRole('button', { name: 'Remove file' });
  
const remove2 = uploadfile.filter({ hasText: '_White and Black Minimalist Professional Accountant Resume.pdf' }).getByRole('button', { name: 'Remove file' });

await remove1.click();
await remove2.click();

await page.waitForTimeout(2000);
await expect(uploadfile).toHaveCount(0)
await expect(uploadfile2).toHaveCount(0)
});

test("upload file-herokuapp.",async({page})=>{

    //locator.setInputFiles();
   // input type = "file". when we have the tag file
await page.goto ("https://the-internet.herokuapp.com/upload");
const fileInput = page.locator("#file-upload");
const filePath = "test-data/Radhika_Srinivas_TeamLead_Resume.pdf";
const uploadButton = page.locator("#file-submit");
const uploadsuccess = page.locator("#content h3");

 await fileInput.setInputFiles(filePath);
 await expect(fileInput).toHaveValue(/Radhika_Srinivas_TeamLead_Resume.pdf/);
 await uploadButton.click();
 await expect(uploadsuccess).toContainText("File Uploaded!");
});

test("multiple files",async({page})=>{

 await page.goto ("https://practice.rcvacademy.com/file-upload");
 const inputFile = page.getByTestId("multi-file-input");
 const files = (["test-data/Playwright_Architecture_Installation_Project_Structure_Interview_QA_Revised.docx","test-data/Playwright_Locator_Interview_Questions_and_Answers.docx"]);
 const uploadfile = page.getByTestId("multi-upload-btn");
 const uploadsuccess = page.locator("#multi-upload-success");

 await inputFile.setInputFiles(files);
 await uploadfile.click();
await expect(uploadsuccess).toContainText("Installation");
});
