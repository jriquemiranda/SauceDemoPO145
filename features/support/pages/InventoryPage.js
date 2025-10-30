export default class InventoryPage {
    constructor(page) {
        this.page = page
        this.title = 'span.title'
    }

    async verificarPagina(url, titulo_secao){
        await this.page.waitForLoadState('networkidle')
        const urlAtual = await this.page.url()
        const tituloSecao = await this.page.textContent(this.title)
        
        if(!tituloSecao.includes(titulo_secao) || !urlAtual.includes(url)){
            throw new Error('Login falhou: página esperada não encontrada.')
        }
    }
}