# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginpage.spec.ts >> Accessing variables from env
- Location: tests\loginpage.spec.ts:7:5

# Error details

```
Error: locator.fill: Unexpected token "!" while parsing css selector "process.env.USER_NAME!". Did you mean to CSS.escape it?
Call log:
  - waiting for process.env.USER_NAME!

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - textbox [ref=e5]
  - generic [ref=e39]:
    - generic [ref=e40]: LOGIN Panel
    - generic [ref=e41]:
      - textbox [ref=e42]
      - text: Username
    - generic [ref=e43]:
      - textbox [ref=e44]
      - text: Password
    - generic [ref=e46]:
      - button "LOGIN" [ref=e47] [cursor=pointer]
      - link "Forgot your password?" [ref=e49] [cursor=pointer]:
        - /url: /symfony/web/index.php/auth/requestPasswordResetCode
  - generic [ref=e52]:
    - text: "Alternative Login :"
    - combobox [ref=e53]:
      - option "-- Select --" [selected]
    - button "Login" [disabled] [ref=e54]
  - generic [ref=e55]:
    - generic [ref=e56]:
      - text: OrangeHRM 4.10.1 © 2005 - 2026
      - link "OrangeHRM, Inc" [ref=e57] [cursor=pointer]:
        - /url: http://www.orangehrm.com
      - text: . All rights reserved.
    - generic [ref=e58]:
      - link [ref=e59] [cursor=pointer]:
        - /url: http://www.linkedin.com/groups?home=&gid=891077
        - img "LinkedIn OrangeHRM group" [ref=e60]
      - link [ref=e61] [cursor=pointer]:
        - /url: http://www.facebook.com/OrangeHRM
        - img "OrangeHRM on Facebook" [ref=e62]
      - link [ref=e63] [cursor=pointer]:
        - /url: http://twitter.com/orangehrm
        - img "OrangeHRM on twitter" [ref=e64]
      - link [ref=e65] [cursor=pointer]:
        - /url: http://www.youtube.com/orangehrm
        - img "OrangeHRM on youtube" [ref=e66]
```

# Test source

```ts
  1  | import test, { expect } from '@playwright/test';
  2  | import dotenv from'dotenv';
  3  | import path from'path';
  4  | 
  5  | // define path environment fill to access varibales
  6  | //dotenv.config({ path: path.resolve(__dirname, 'Environment.env')});
  7  | test('Accessing variables from env',async({page})=>{
  8  |     await page.goto(process.env.BASE_URL!)
> 9  |     await page.locator('process.env.USER_NAME!').fill(process.env.BASE_USER!)
     |                                                  ^ Error: locator.fill: Unexpected token "!" while parsing css selector "process.env.USER_NAME!". Did you mean to CSS.escape it?
  10 |     await page.locator('process.env.PASS_WORD!').fill(process.env.BASE_PASS!)
  11 |     await page.locator('process.env.LOGIN_BTN!').click()
  12 |     await expect(page).toHaveURL(/dashboard/)
  13 |     // await page.goto(process.env.BASE_URL!)
  14 |     // await page.locator('#txtUsername').fill(process.env.BASE_USER!)
  15 |     // await page.locator('#txtPassword').fill(process.env.BASE_PASS!)
  16 |     // await page.locator('#Loginbtn').click()
  17 |     // await expect(page).toHaveURL(/login/)
  18 | })
```