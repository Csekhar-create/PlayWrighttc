import test from "@playwright/test";

test('check title',async({page})=>{
    //launch url
    await page.goto('https://www.instagram.com/accounts/login/?hl=en')
    //suspend for 3 seconds
    await page.waitForTimeout(3000)
    const Expected_Title:string ='Google'
    const Actual_Title:string = await page.title()
    if (Actual_Title === Expected_Title) {
        console.log(`Title is matching ${Expected_Title} ${Actual_Title} Test Pass`)
    }else {
        console.log(`Title is Not matching ${Expected_Title} ${Actual_Title} Test Fail`)

    }
})

test('Verify the url protocal',async({page})=>{
    //launch url 
    await page.goto('http://amazon.in')
    await page.waitForTimeout(3000)
    const Expected:string ='https://'
    const Actual:string = page.url()
    if (Actual.startsWith(Expected)){
        console.log()
    console.log(`Url is Secured ${Expected} ${Actual} Test Pass`)
    }
    else {
        console.log(`url is Not Secured ${Expected} ${Actual} Test Fail`)
    }
})