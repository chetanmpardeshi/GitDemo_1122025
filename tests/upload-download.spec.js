/*
const ExcelJs = require('exceljs');

const{test, expect}= require('@playwright/test');


async function WriteExcelTest(searchText, replaceText, change, filePath) {

    
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath)
    const worksheet = workbook.getWorksheet('Sheet1');
    
    const output = await readExcel(worksheet, searchText);

    const cell = worksheet.getCell(output.row, output.column+change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText)
{
    let output = {row:-1,column:-1};
        worksheet.eachRow((row, rownumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                output.row=rownumber;
                output.column=colNumber;
            }
        })
    })
    return output;
    
}

//WriteExcelTest("Mango", "Republic3", {rowChange:0, colChange:2}, "Excel_download_test.xlsx");


test('Upload download excel validation', async ({page})=>{
await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
const downloadPromise = page.waitForEvent('download');
await page.getByRole('button', {name:'Download'}).click();
await downloadPromise;

WriteExcelTest("Mango", "888", {rowChange:0, colChange:2}, "Excel_download_test.xlsx");

await page.locator("#fileinput").click();
await page.locator("#fileinput").setInputFiles("Excel_download_test.xlsx");



})



*/