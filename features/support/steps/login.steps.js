import { Given, When, Then } from '@cucumber/cucumber'
import LoginPage from '../pages/LoginPage.js'
import InventoryPage from '../pages/InventoryPage.js'

// Variaveis dos objetos
let loginPage, inventoryPage


Given('que estou na pagina de login', async () => {
    loginPage = new LoginPage(page)
    inventoryPage = new InventoryPage(page)

    await page.goto('https://www.saucedemo.com')
})

When('preencho o {string} e {string}', async (usuario, senha) => {
    await loginPage.preencher_login(usuario, senha)
})

When('clico no login', async () => {
    await loginPage.submeter_login()
})

Then('vou para a pagina {string} e vejo {string}', async (url, titulo_secao) => {
    await inventoryPage.verificarPagina(url, titulo_secao)
})