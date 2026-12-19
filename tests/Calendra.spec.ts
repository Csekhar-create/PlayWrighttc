import test from "@playwright/test";
import { freemem } from "node:os";

test('Handling Calender1',async({page})=>{
    let dob:string = '2-Dec-1987'
    let [date,month,year] = dob.split('-')
    await page.goto('https://flights.qedgetech.com/register.html')
    await page.waitForTimeout(3000)
    //click on date pickect to oprn calender
    await page.locator('#popupDatepicker').click()
    //select year from year listbox
    await page.locator('.ui-datepicker-year').selectOption({label:year})
    await page.waitForTimeout(3000)
    //select month from month listbox
    await page.locator('.ui-datepicker-month').selectOption({label:month})
    await page.waitForTimeout(3000)
    //store table into one varibale
    const webtable = page.locator('.ui-datepicker-calendar')
    //get all rows which are in tr
    const AllRows = webtable.locator('tr')
    const rowcount = await AllRows.count()
    //iterate all rows 
    for (let i=1;i<rowcount;i++)
    {
        //get cells from each row
        const allcells = AllRows.nth(i).locator('td')
        const cellcount = await allcells.count()
        //iterate all cells
        for(let j=0;j<cellcount;j++)
        {
            if(await allcells.nth(j).innerText()===date)
            {
            allcells.nth(j).click()
            }
        }

    }
    //capture the text from text
    const datecapture = await page.locator('#popupDatepicker').inputValue()
    console.log(datecapture)
     await page.waitForTimeout(5000)


})

test('Second way calender',async({page})=>{
     let dob:string = '5-Feb-2021'
    let [date,month,year] = dob.split('-')
    await page.goto('https://flights.qedgetech.com/register.html')
    await page.waitForTimeout(3000)
    //click on date pickect to oprn calender
    await page.locator('#popupDatepicker').click()
    //select year from year listbox
    await page.locator('.ui-datepicker-year').selectOption({label:year})
    await page.waitForTimeout(3000)
    //select month from month listbox
    await page.locator('.ui-datepicker-month').selectOption({label:month})
    await page.waitForTimeout(3000)
    //await page.locator(`//a[text()=${date}]`).click()
    await page
    .locator(`.ui-datepicker-calendar td>>text="${date}"`)
    .click()
     //capture the text from text
    const datecapture = await page.locator('#popupDatepicker').inputValue()
    console.log(datecapture)
     await page.waitForTimeout(5000)

})
test('Calender date selection',async({page})=>{
    let dob ='2/december/2023'
    const[date,month,year] = dob.split('/')
      await page.goto('https://jqueryui.com/datepicker/')
    await page.waitForTimeout(3000)
    const frame =  page.frameLocator('.demo-frame')
    //click text box in a frame to open calender
    await frame.locator('#datepicker').click()
    //store calender year and month
    const calYear = frame.locator('.ui-datepicker-year')
    const calMonth = frame.locator('.ui-datepicker-month')
    while((await calYear.textContent())!=year || (await calMonth.textContent())?.toLowerCase()!=month.toLowerCase())
    {
        //click prev button
        await frame.getByText('Prev',{exact:true}).click()

    }
    await frame
    .locator(`.ui-datepicker-calendar td>>text="${date}"`)
    .click()
     const datecapture = await frame.locator('#datepicker').inputValue()
    console.log(datecapture)
     await page.waitForTimeout(5000)


})