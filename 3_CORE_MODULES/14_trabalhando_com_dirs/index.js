const fs = require('fs')

if(!fs.existsSync('./minhapasta')){
    console.log('Não existe!')
    fs.mkdirSync("minha pasta")
}

else if(fs.existsSync('./minhapasta')){
    console.log('existe!')
}