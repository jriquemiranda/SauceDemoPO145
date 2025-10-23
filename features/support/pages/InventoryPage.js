export default class InventoryPage {
    constructor(page) {
        this.page = page
        this.title = 'span.title'
    }

    async verificarPaginaInventario(){
        await this.page.waitForSelector(this.title)
        const tituloSecao = await this.page.textContent(this.title)
        if(!tituloSecao.includes('Products')){
            throw new Error('Login falhou: página de invetário não encontrada.')
        }
    }
}