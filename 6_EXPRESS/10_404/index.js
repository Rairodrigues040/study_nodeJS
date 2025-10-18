const express = require('express')
const app = express()
const port = 3000 // variável ambiente

const path = require('path')

//variavel chamando o Router
//não precisa colocar index.js pq ele já entende que é um index
const users = require('./users')

//ler body
app.use(
    express.urlencoded({
        extended: true,
    })
)

const basePath = path.join(__dirname, 'template')

app.use('/users', users)

app.use(express.json())

//definindo a pasta public como estática
app.use(express.static('public'))

app.get('/', (requisicao, resposta) => {
resposta.sendFile(`${basePath}/index.html`)
})

// middleware para página 404
app.use(function(req, res, next) {
    res.status(404).sendFile(`${basePath}/404.html`)
})

app.listen(port, () => {
console.log(`App rodando na porta ${port}`)
})

