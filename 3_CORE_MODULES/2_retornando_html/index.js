const http = require('http')

const port = 3000

const server = http.createServer((requisition, response) => {
  response.statusCode = 200
  response.setHeader('Content-Type', 'text/html')
  response.end('<h1>Olá, este é meu primeiro server com HTML!</h1><p>oiiiii</p>')
})

server.listen(port, () => {
  console.log(`Servidor rodando na porta: ${port}`)
})
