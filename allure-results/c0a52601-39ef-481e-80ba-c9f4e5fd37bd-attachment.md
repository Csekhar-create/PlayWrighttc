# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginpage.spec.ts >> Accessing variables from env
- Location: tests\loginpage.spec.ts:7:5

# Error details

```
Error: page.goto: url: expected string, got undefined
```

# Test source

```ts
  1  | import test from '@playwright/test';
  2  | import dotenv from'dotenv';
  3  | import path from'path';
  4  | 
  5  | // define path environment fill to access varibales
  6  | dotenv.config({ path: path.resolve(__dirname, 'Environment.env')});
  7  | test('Accessing variables from env',async({page})=>{
> 8  |     await page.goto(process.env.BASE_URL!)
     |                ^ Error: page.goto: url: expected string, got undefined
  9  |     await page.locator('#').fill(process.env.BASE_USER!)
  10 |     await page.locator('#').fill(process.env.BASE_PASS!)
  11 |     await page.locator('#').click()
  12 | })
```