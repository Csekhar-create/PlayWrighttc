import test from "@playwright/test";

test('Register form',async function({page}){
await page.goto('https://qa-practice.razvanvancea.ro/register.html')
await page.waitForTimeout(3000)
await page.getByRole('textbox',{name:'first Name'}).fill('chandra')
await page.getByPlaceholder('Enter last name').fill('Test')
await page.getByRole('textbox',{name:'Enter phone number'}).fill('3434433')
await page.getByRole('combobox').selectOption('Ireland')
await page.getByPlaceholder('Enter email').fill('343t@gmail.com')
await page.getByRole('textbox',{name:'password'}).fill('dt453434ee')
await page.getByText('I agree with the terms and conditions').click()
await page.getByText('Register',{exact:true}).nth(1).click()
await page.waitForTimeout(3000)
})

// test('get all label from page',async({page})=>{
//     await page.goto('https://qa-practice.netlify.app/register')
//     await page.waitForTimeout(3000)
//     //capture all labels from webpage
//     const all_Label = await page.locator('form#registerForm div label').allTextContents()
//     console.log(all_Label)
// })
