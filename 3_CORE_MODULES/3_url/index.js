const url = require('url')
const address = 'https://www.meusite.com.br/catalog?produtos=cadeira'
const parsedUrl = new url.URL(address)

console.log(parsedUrl.host) //meu site
console.log(parsedUrl.pathname) //página que o meu site está
console.log(parsedUrl.search) // o que ele está pesquisando na página
console.log(parsedUrl.searchParams) // a url dos parâmetros
console.log(parsedUrl.searchParams.get('produtos')) //busca direta no resultado
