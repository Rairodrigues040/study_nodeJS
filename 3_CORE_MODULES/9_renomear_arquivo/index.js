const fs = require('fs')

//rename renomeia arquivos
fs.rename("arquivo.txt", "novoarquivo.txt", function(err){
    
    if(err){
        console.log(err)
        return
    }


    console.log('Arquivo nomeado!')
})