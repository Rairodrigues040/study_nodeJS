const http = require('http')
const fs = require('fs')

const port = 3000

const server = http.createServer((requisition, response) => {
    fs.readFile('mensagem.html', (err, data) =>{
        response.writeHead(200,{'Content-Type': 'text/html'})//writeHeader permite adicionar o statusCode e o setHeader
        response.write(data)
        return response.end() //encerra a resposta http explicitamente
    })
})

server.listen(port, () => {
  console.log(`Servidor rodando na porta: ${port}`)
})
