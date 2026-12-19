# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Ownertest.spec.ts >> register form
- Location: tests\Ownertest.spec.ts:3:5

# Error details

```
Error: Playwright Test did not expect test.describe.configure() to be called here.
Most common reasons include:
- You are calling test.describe.configure() in a configuration file.
- You are calling test.describe.configure() in a file that is imported by the configuration file.
- You have two different versions of @playwright/test. This usually happens
  when one of the dependencies in your package.json depends on @playwright/test.
- You are calling test.describe.configure() from an async test.describe() block. Only sync ones are supported.
```

# Test source

```ts
  1  | import test from "@playwright/test";
  2  | 
  3  | test('register form',async({page})=>{
> 4  |     test.describe.configure({timeout:5000})
     |                   ^ Error: Playwright Test did not expect test.describe.configure() to be called here.
  5  |     await page.goto('https://qa-practice.razvanvancea.ro/register.html')
  6  |     await page.waitForTimeout(3000)
  7  |     await page.locator('div.form-group input').first().fill('Ashok',{timeout:3000})
  8  |     await page.locator('div.form-group input').nth(1).fill('chandra')
  9  |     await page.locator("input[id$='phone']").fill('3532242')
  10 |     await page.locator('select[class^="browser-default custom-select"]').selectOption('India')
  11 |     await page.locator('input[id*="emailAddress"]').fill('chandra@gmail.com')
  12 |     await page.locator('input#password').fill('Testing@1234')
  13 |     await page.locator('input.form-check-input').click()
  14 |     await page.waitForTimeout(3000)
  15 |     await page.locator('button[type="submit"]').click()
  16 |     await page.waitForTimeout(5000)
  17 | })
  18 | 
  19 | test('xpath example', async({page})=>{
  20 | 
  21 | 
  22 | await page.goto('https://qa-practice.netlify.app/register')
  23 | 
  24 | await page.waitForTimeout(3000)
  25 | 
  26 | await page.locator("//form[@id='registerForm']//following:: input[@id='firstName']").fill('admin')
  27 | 
  28 | await page.locator("(//form[@id='registerForm']//following::input) [2]").fill('Para')
  29 | 
  30 | await page.locator("(//form[@id='registerForm']//following::input) [3]").fill('09878675')
  31 | 
  32 | await page.locator("(//form[@id='registerForm']//following::select) [1]").selectOption('India')
  33 | 
  34 | await page.locator("(//form[@id='registerForm']//following:: input) [4]").fill('test@gmail.com')
  35 | await page.locator("(//form[@id='registerForm']//following:: input) [5]").fill('test')
  36 | await page.locator("(//form[@id='registerForm']//following::input) [6]").click()
  37 | await page.locator("(//form[@id='registerForm']//following::button) [1]").click()
  38 | 
  39 | })
```