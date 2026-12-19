import test from "@playwright/test";

test('Handling the non multi',async({page})=>{
    await page.goto('https://gmail.com')
    await page.waitForTimeout(3000)
    await page.locator("div[jsname='oYxtQd']").click()
    await page.locator("div[jsname='oYxtQd']").waitFor({state:'visible'})
})