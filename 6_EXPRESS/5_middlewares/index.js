const express = require('express')
const app = express()
const port = 3000 // variável ambiente

const path = require('path')

const basePath = path.join(__dirname, 'template')

//middleware
const checkAuth = function(req, res, next){
    req.authStatus = true

    if(req.authStatus){
        console.log('Está autenticado, pode continuar')
        //sem o next a página fica carrregando infinitamente
        next()
    } else {
        console.log('Não está logado, faça o login para continuar')
        next()
    }
}
 app.use(checkAuth)

//todos os dados, por exemplo, preenchimento de formulário
//vem tudo pela requisição(req)
//reposta é o que é enviado ao usuário
//req é o que recebemos
//res é o que enviamos para o usuário
app.get('/', (requisicao, resposta) => {

resposta.sendFile(`${basePath}/index.html`)

})

app.listen(port, () => {

console.log(`App rodando na porta ${port}`)

})