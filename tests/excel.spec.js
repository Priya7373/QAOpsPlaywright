const ExcelJs = require('exceljs');
const {test,expect} = require('@playwright/test');

async function writeExcel(searchtext, replacetext, change, filepath, sheetname) {
    
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filepath);
    const worksheet = workbook.getWorksheet(sheetname);
    const output = await readExcel(searchtext, worksheet);
    const cell = worksheet.getCell(output.row,output.column+change.colchange);
    cell.value = replacetext;
    await workbook.xlsx.writeFile(filepath);
}

async function readExcel(searchtext, worksheet) {
    let output = {row:-1,column:-1};
    worksheet.eachRow((row,rowNumber)=>{
        row.eachCell((cell,colNumber)=>{
            if(cell.value === searchtext){
               output.row = rowNumber;
               output.column= colNumber;
               console.log(output.row);
               console.log(output.column);
            }
        })
    })
    return output;
}

test('upload download excel validation', async({page})=>{
    
    const searchtext = 'Mango';
    const updateValue = 350;
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const promisedown = page.waitForEvent('download');
    await page.getByRole("button",{name:'Download'}).click();
    await promisedown;
    writeExcel(searchtext, updateValue , {rowchange:0,colchange:2}, "Downloads/download.xlsx","Sheet1");
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("Downloads/download.xlsx");
    const textlocator = await page.getByText(searchtext);
    const desiredrow = await page.getByRole('row').filter({hasText:textlocator});
    await expect(desiredrow.locator("#cell-4-undefined")).toContainText(updateValue);

})

