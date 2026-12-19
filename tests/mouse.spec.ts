import test, { expect } from "@playwright/test";

test('hadaling the hover',async({page})=>{
    await page.goto('https://www.spicejet.com/')
    await page.waitForTimeout(3000)
    await page.getByText('Add-ons',{exact:true}).first().hover()
    const webtext :string = await page.getByTestId('test-id-Extra Seat').innerText()
    console.log(webtext)
    await expect(page.getByTestId('test-id-Extra Seat')).toBeVisible()
    await page.waitForTimeout(3000)

})
test('double click',async({page})=>{
await page.goto('https://qa-practice.netlify.app/double-click')
await page.waitForTimeout(3000)
await page.getByText('Double click me',{exact:true}).dblclick()
    //alertnate method to double click
    await page.getByText('Double click me',{exact:true}).click({clickCount:2})
    const message = await page.locator('#double-click-result').innerText();
    console.log(message)
    await expect(page.locator('#double-click-result')).toBeVisible()
    await page.waitForTimeout(3000)

})