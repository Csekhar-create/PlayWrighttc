import test from "@playwright/test";

test('verify the fill form',async function({page}){
    await page.goto('https://qa-practice.razvanvancea.ro/bugs-form.html')
    await page.waitForTimeout(3000)
    await page.getByRole('textbox',{name:'First name'}).fill('chandra')
    await page.getByPlaceholder('Enter last name').fill('raj')
    await page.getByRole('textbox',{name:'Enter phone number'}).fill('343222')
    await page.getByRole('combobox').selectOption('Ireland')
    await page.getByPlaceholder('Enter email').fill('Test2@34333')
    await page.getByPlaceholder('Password').fill('866yhggy6@')
    await page.getByText('I agree with the terms and conditions',{exact:true}).click()
    await page.getByText('Register',{exact:true}).nth(3).click()
    await page.waitForTimeout(3000)
})