const http = require('http')

const port = 3000

const server = http.createServer((requisition, response) => {
    response.write('oi HTTP') //inicio a minha resposta, mas tenho que finalizar ela
    response.end() //Finalizo a minha resposta
} )

server.listen(port, () => {
    console.log(`Servidor rodando na porta: ${port}`)
})