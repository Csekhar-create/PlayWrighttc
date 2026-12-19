import test from "@playwright/test";

test('register form',async({page})=>{
    test.describe.configure({timeout:5000})
    await page.goto('https://qa-practice.razvanvancea.ro/register.html')
    await page.waitForTimeout(3000)
    await page.locator('div.form-group input').first().fill('Ashok',{timeout:3000})
    await page.locator('div.form-group input').nth(1).fill('chandra')
    await page.locator("input[id$='phone']").fill('3532242')
    await page.locator('select[class^="browser-default custom-select"]').selectOption('India')
    await page.locator('input[id*="emailAddress"]').fill('chandra@gmail.com')
    await page.locator('input#password').fill('Testing@1234')
    await page.locator('input.form-check-input').click()
    await page.waitForTimeout(3000)
    await page.locator('button[type="submit"]').click()
    await page.waitForTimeout(5000)
})

test('xpath example', async({page})=>{


await page.goto('https://qa-practice.netlify.app/register')

await page.waitForTimeout(3000)

await page.locator("//form[@id='registerForm']//following:: input[@id='firstName']").fill('admin')

await page.locator("(//form[@id='registerForm']//following::input) [2]").fill('Para')

await page.locator("(//form[@id='registerForm']//following::input) [3]").fill('09878675')

await page.locator("(//form[@id='registerForm']//following::select) [1]").selectOption('India')

await page.locator("(//form[@id='registerForm']//following:: input) [4]").fill('test@gmail.com')
await page.locator("(//form[@id='registerForm']//following:: input) [5]").fill('test')
await page.locator("(//form[@id='registerForm']//following::input) [6]").click()
await page.locator("(//form[@id='registerForm']//following::button) [1]").click()

})