const http = require('http')
const fs = require('fs')

const port = 3000

const server = http.createServer((requisition, response) => {

    const urlInfo = require('url').parse(requisition.url, true)
    const name = urlInfo.query.name

    if(!name){
      fs.readFile('index.html', (err, data) =>{ //data é o conteúdo do arquivo index.html, lido com sucesso.
        response.writeHead(200,{'Content-Type': 'text/html'})//writeHeader permite adicionar o statusCode e o setHeader
        response.write(data)
        return response.end() //encerra a resposta http explicitamente
    })
  }
    else{

      const nameNewLine = name + '\r\n'

      fs.appendFile("arquivo.txt", nameNewLine, (err, data) => {
        response.writeHead(302,{
          Location: '/',
        })
      return response.end()
    })
  }
})

server.listen(port, () => {
  console.log(`Servidor rodando na porta: ${port}`)
})
