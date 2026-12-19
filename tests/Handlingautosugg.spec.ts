import test, { Locator } from "@playwright/test";

test('Handling auto Suggestion',async({page})=>{
await page.goto('https://google.com')
await page.waitForTimeout(3000)
//type some text in textbox
await page.keyboard.insertText('TCS careers ')
// get collection of all suggestions
const auto_suggestion = await page.locator("ul[role='listbox']>li").allInnerTexts()
console.log(`no of items are ${auto_suggestion.length}`)
for (const element of auto_suggestion) {
    console.log(element)
    
}
})

//ul[role='listbox']>li:nth-chil(4) any specific child element   