import test from "@playwright/test";
test('To check test1',async({page})=>{
    
    //launch URL
    await page.goto('https://flipkart.com',{waitUntil:"load"})
    //suspend tool for 3 seconds
    await page.waitForTimeout(5000)
    //print page title and length of title
    const page_title:string = await page.title()
        console.log(page_title)
        console.log(page_title.length)
        //print url and length of url
         const page_Url:string = page.url()
         console.log(page_Url)
         console.log(page_Url.length)
})