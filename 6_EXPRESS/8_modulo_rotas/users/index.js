const express = require('express');
const router = express.Router();

const path = require('path');

const basePath = path.join(__dirname, '../template')

//ler body
router.use(
    express.urlencoded({
        extended: true,
    })
)

router.use(express.json())

// rotas
router.get('/add', (req, res) => {
    res.sendFile(`${basePath}/userForm.html`)
})

router.post('/save', (req, res) => {
    console.log(req.body)

    const name = req.body.name
    const age = req.body.age

    console.log(`O nome do usuário é ${name}  e ele tem ${age} anos.`)

    res.sendFile(`${basePath}/userForm.html`)
})

router.get('/:id', (requisicao, resposta) => {

    const id = requisicao.params.id;

    // leitura da tabela users, no banco de dados
    console.log(`Estamos buscando pelo usuário: ${id}`)

    resposta.sendFile(`${basePath}/users.html`)
})


module.exports = router;