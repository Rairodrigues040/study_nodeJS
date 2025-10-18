const express = require('express')
const app = express()
const port = 3000 // variável ambiente

const path = require('path')

const basePath = path.join(__dirname, 'template')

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