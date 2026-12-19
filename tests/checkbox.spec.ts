import test, { expect, Locator } from "@playwright/test";

test('Handling the check box',async({page})=>{
    await page.goto('https://mail.rediff.com/cgi-bin/login.cgi')
    await page.waitForTimeout(3000)
    //assert check box to bechecked
    await expect(page.locator('#remember')).toBeChecked()
    //Verify checkbox is checked or unchecked
    const checkbox:Locator = page.locator('#remember')
    const status:boolean = await checkbox.isChecked()
    console.log(`check box status is:${'status'}`)
     //uncheck from selection
    await checkbox.uncheck()
    await page.waitForTimeout(3000)
    //assert checkbox not be checked
    await expect(checkbox).not.toBeChecked()
    //check check box
    await checkbox.check()
    await page.waitForTimeout(3000)
})

test ('handling to radio button',async({page})=>{
    await page.goto('https://qa-practice.netlify.app/radiobuttons')
    await page.waitForTimeout(4000)
    //verify radio button is checked or not
    const radio_status:boolean = await page.locator('#radio-button1').isChecked()
    console.log(`First Radio button status is:${radio_status}`)
    //verify radio button is enabled or not
    const radio_diabled:boolean = await page.locator('#radio-button4').isDisabled()
    console.log(`Radio button disabled is:${radio_diabled}`)
    //verify radio button is checked or not
    const radio_status1:boolean = await page.locator('#radio-button3').isChecked()
    console.log(`Third  Radio button status is:${radio_status1}`)


})