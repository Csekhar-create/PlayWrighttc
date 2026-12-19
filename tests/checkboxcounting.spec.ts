import test, { Locator } from "@playwright/test";
test('Counting checkboxes',async({page})=>{
    await page.goto('file:///D:/checkbox_1.html')
    await page.waitForTimeout(3000)
    //store all checkboxes into one varibale
    const all_Checkboxes :Locator = page.locator("input[type='checkbox']")
    //count no of checkeboxes
    const check_Count = await all_Checkboxes.count()
    console.log(`No of checkboxes are:${check_Count}`)
    //iterate all checkboxes
    for(let i=0;i<check_Count;i++)
    {
        //verify each checkbox status
        const eachcheckbox_status:boolean =await all_Checkboxes.nth(i).isChecked()
        //get each checkbox name from collection
        const eachcheckName  = await all_Checkboxes.nth(i).getAttribute('value')
        console.log(`${eachcheckName}:: ${eachcheckbox_status}`)
        if(eachcheckbox_status)
        {
            await all_Checkboxes.nth(i).uncheck()
        }
        else{
            await all_Checkboxes.nth(i).check()
        }
        await page.waitForTimeout(4000)
    }
})