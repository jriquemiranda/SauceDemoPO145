import { AfterAll, BeforeAll } from '@cucumber/cucumber'
import { chromium } from 'playwright'

// Linha do tempo
// BeforeAll - Before - BeforeStep - Teste - AfterStep - After - AfterAll

let browser, context, page

BeforeAll(async () => {
    browser = await chromium.launch({ headless:false })
    context = await browser.newContext()
    page = await context.newPage()
    global.page = page
})

AfterAll(async () => {
    await browser.close()
})