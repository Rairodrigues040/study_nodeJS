const fs = require("fs")

//unlink remove arquivos
//unlinkSync remove arquivos de forma síncrona
fs.unlink('arquivo.txt', function(err) {

    if(err){
        console.log(err)
        return
    }

    console.log('Arquivo removido')
})