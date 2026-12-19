import test from "@playwright/test";

test('keyboard click',async({page})=>{
    await page.goto('https://google.com')
    await page.waitForTimeout(3000)
    await page.keyboard.type('tcs ')
    await page.waitForTimeout(3000)
    for(let i=1;i<=4;i++)
    {
         await page.waitForTimeout(3000)
        await page.keyboard.press('ArrowDown')
        
    }
    await page.waitForTimeout(3000)
    await page.keyboard.press('Enter')
})

test('handling keyboard email',async({page})=>{
    await page.goto('https://gmail.com')
    await page.waitForTimeout(3000)
    await page.getByText('Create account').first().click()
    for(let i=1;i<=3;i++)
    {
      await page.waitForTimeout(3000)
      await page.keyboard.press('ArrowUp')  
    }
    await page.waitForTimeout(3000)
    await page.keyboard.press('Enter')
    await page.getByRole('textbox',{name:'First name'}).waitFor()
    await page.getByRole('textbox',{name:'First name'}).fill('Akhilesh')
    await page.getByRole('textbox',{name:'First name'}).waitFor()
    //await page.keyboard.insertText('Akhilesh')
    await page.waitForTimeout(3000)

})