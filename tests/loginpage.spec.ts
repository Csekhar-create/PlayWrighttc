import test, { expect } from '@playwright/test';
import dotenv from'dotenv';
import path from'path';

// define path environment fill to access varibales
//dotenv.config({ path: path.resolve(__dirname, 'Environment.env')});
test('Accessing variables from env',async({page})=>{
    await page.goto(process.env.BASE_URL!)
    await page.locator(process.env.USER_NAME!).fill(process.env.BASE_USER!)
    await page.locator(process.env.PASS_WORD!).fill(process.env.BASE_PASS!)
    await page.locator(process.env.LOGIN_BTN!).click()
    await expect(page).toHaveURL(/dashboard/)
    // await page.goto(process.env.BASE_URL!)
    // await page.locator('#txtUsername').fill(process.env.BASE_USER!)
    // await page.locator('#txtPassword').fill(process.env.BASE_PASS!)
    // await page.locator('#Loginbtn').click()
    // await expect(page).toHaveURL(/login/)
})