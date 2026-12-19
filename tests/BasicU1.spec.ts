import { test ,expect } from "@playwright/test";
test('Basic Test',async({page})=>{
    await page.goto('https://qa-practice.netlify.app/auth_ecommerce')
    await page.waitForTimeout(3000)
    //assert text  Login - Shop is visible 
    await expect(page.locator('div#loginSection>h2')).toBeVisible()
    await page.getByRole('textbox',{name:'Email'}).fill('admin@admin.com')
    await page.waitForTimeout(3000)
    //capture username value
    const username = await page.getByRole('textbox',{name:'Email'}).inputValue()
    //assert textbox have your expected value
    await expect(page.getByRole('textbox',{name:'Email'})).toHaveValue('admin@admin.com')
    await page.getByPlaceholder('Enter Password - insert admin123').fill('admin123')
    //capture password from textbox
    const password = await page.getByPlaceholder('Enter Password - insert admin123').inputValue()
    //assert textbox have your expected value
    await expect.soft(page.getByPlaceholder('Enter Password - insert admin123')).toHaveValue('admin123')
    console.log(`${username}  ${password}`)
    await page.getByText('Submit',{exact:true}).click({force:true})
    await expect(page.getByText('SHOPPING CART')).toHaveText(/SHOPPING/)
     await page.waitForTimeout(3000)

})
