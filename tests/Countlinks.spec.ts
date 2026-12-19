import test from "@playwright/test";

test('Counting no of link',async({page})=>{
    await page.goto('https://whatsapp.com/',{waitUntil:'load'})
    await page.waitForTimeout(3000)
    //get collection of links in a webpage which are stored into Html tag a
    const all_Links = page.locator('a')
    //count  no of links
    const count_Links = await all_Links.count()
    console.log(`No of Links are ${count_Links}`)
    //iterate all links
    for(let i=0;i<count_Links;i++)
    {
       //capture link text
       const linkname = await all_Links.nth(i).innerText()
       console.log(`link index ${i}:: ${linkname}`)
       //capture all links urls
       const link_Url= await all_Links.nth(i).getAttribute('href')
       console.log(link_Url)
    }

})