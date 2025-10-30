#language: pt
Funcionalidade: Login no SauceDemo

    ## Exemplo simples!
    # Cenario: Login com sucesso
    #     Dado que estou na pagina de login
    #     Quando preencho o usuario "standard_user" e a senha "secret_sauce"
    #     E clico no login
    #     Entao vou para a pagina Inventory

    ## Exemplo de esquema do cenario
    Esquema do Cenario: Login com sucesso
        Dado que estou na pagina de login
        Quando preencho o "<usuario>" e "<senha>"
        E clico no login
        Entao vou para a pagina "<url>" e vejo "<titulo_secao>"
    Exemplos:
    | usuario       | senha        | url       | titulo_secao |
    | standard_user | secret_sauce | inventory | Products     |
    | visual_user   | secret_sauce | inventory | Products     |
