const express = require('express')
const app = express()
const port = 3000 // variável ambiente

const path = require('path')

const basePath = path.join(__dirname, 'template')

//ler body
app.use(
    express.urlencoded({
        extended: true,
    })
)

app.use(express.json())

// rotas
app.get('/users/add', (req, res) => {
    res.sendFile(`${basePath}/userForm.html`)
})

app.post('/users/save', (req, res) => {
    console.log(req.body)

    const name = req.body.name
    const age = req.body.age

    console.log(`O nome do usuário é ${name}  e ele tem ${age} anos.`)

    res.sendFile(`${basePath}/userForm.html`)
})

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

