import test, { Locator } from "@playwright/test";
test('Verify Item in Listbox',async({page})=>{
    let Expected_Item ='crafts'
    let Item_Exist =false
    await page.goto('https://www.ebay.com/')
    await page.waitForTimeout(3000)
    const listbox:Locator = page.locator('#gh-cat')
    //get all option from listbox
    const all_Options = listbox.locator('option')
    //count all options
     const option_Count = await all_Options.all()
     console.log(`No of options in Listbox: ${option_Count.length}`)
     for (const element of option_Count) {
        const option_text = await element.textContent()
        console.log(option_text)
        await page.waitForTimeout(500)
          if(option_text?.toLowerCase() === Expected_Item)
        {
          Item_Exist=true
          break

        }
     }
     if(Item_Exist)
     {
        console.log(`Item Found in Listbox::${Expected_Item}`)
     }
     else{
        console.log(`Item Not Found in Listbox::${Expected_Item}`)
     }
await page.waitForTimeout(3000)

})