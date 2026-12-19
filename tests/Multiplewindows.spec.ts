import test from "@playwright/test";
test('Handling Multiple Windows',async({page})=>{
    await page.goto('https://gmail.com')
    await page.waitForTimeout(3000)
    //Wait for "popup" event to appear on the page
    const helpPromise = page.waitForEvent('popup')
    ////click help link which is responsible to open in new tab
    await page.locator("a[target='_blank']").nth(1).click()
    //store result of new window into one reference
    const newPageHelp = await helpPromise
    //to perform any actions on child window you must take help  of newpage object
    //click on community link
    await page.waitForLoadState()
    await newPageHelp.locator("a[data-stats-id='accounts:community']").click()
    //get title and close
    console.log(`Child Window Title:: ${await newPageHelp.title()}`)
    await page.waitForTimeout(3000)
    newPageHelp.close()
    //Wait for "popup" event to appear on the page
    const privacyPromise = page.waitForEvent('popup')
    ////click privacy link which is responsible to open in new tab
    await page.locator("a[target='_blank']").nth(2).click()
    //store result of new window into one reference
    const newPagePrivacy = await privacyPromise
    await newPagePrivacy.getByText('Terms of Service',{exact:true}).nth(0).click({force:true})
    await page.waitForLoadState()
    console.log(`Child Window Title:: ${await newPagePrivacy.title()}`)
    await page.waitForTimeout(3000)
    newPagePrivacy.close()
    //go back to parent 
    await page.bringToFront()
    await page.waitForTimeout(3000)
    console.log(`Parent Window Title is:: ${await page.title()}`)
    await page.locator("#identifierId").fill('pranga2010@gmail.com')
    await page.waitForTimeout(3000)
    await page.close()
    })
