const http = require('http')
const fs = require('fs')
const url = require('url')

const port = 3000

const server = http.createServer((requisition, response) => {
  const query = url.parse(requisition.url, true)
  const filename = query.pathname.substring(1) || 'index.html' // se não for passado, carrega index.html

  fs.readFile(filename, (err, data) => {
    if (err) {
      fs.readFile('404.html', (err404, data404) => {
        response.writeHead(404, { 'Content-Type': 'text/html' })
        response.write(data404 || 'Página não encontrada')
        return response.end()
      })
    } else {
      response.writeHead(200, { 'Content-Type': 'text/html' })
      response.write(data)
      return response.end()
    }
  })
})

server.listen(port, () => {
  console.log(`Servidor rodando na porta: ${port}`)
})
