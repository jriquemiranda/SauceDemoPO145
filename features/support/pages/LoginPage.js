export default class LoginPage {
    constructor(page){
        this.page = page
        this.username = '#user-name'
        this.password = '[data-test="password"]'
        this.loginButton = '.btn_action'
        this.url = 'https://www.saucedemo.com/'
    }
    // Funções que interagem com os elementos da página
    async preencher_login(username, password){
        await this.page.fill(this.username, username)
        await this.page.fill(this.password, password)
        // await this.page.click(this.loginButton)
    }

    async submeter_login(){
        await this.page.click(this.loginButton)
    }
}