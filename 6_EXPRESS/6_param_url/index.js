const express = require('express')
const app = express()
const port = 3000 // variável ambiente

const path = require('path')

const basePath = path.join(__dirname, 'template')


app.get('/users/:id', (requisicao, resposta) => {

    const id = requisicao.params.id;

    // leitura da tabela users, no banco de dados
    console.log(`Estamos buscando pelo usuário: ${id}`)

    resposta.sendFile(`${basePath}/users.html`)
})

app.get('/', (requisicao, resposta) => {
resposta.sendFile(`${basePath}/index.html`)
})

app.listen(port, () => {
console.log(`App rodando na porta ${port}`)
})