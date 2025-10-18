const express = require('express');
const exphbs = require('express-handlebars');

const app = express();
const PORT = 3000;

app.engine('handlebars', exphbs.engine())
app.set('view engine', 'handlebars');

app.get('/dashboard', (req, res) => {

    const items = ["Item A", "Item B", "Item C", "Item D"]

    res.render('dashboard', {items});
})

app.get('/post', (req, res) => {

    const post = {  
        title: "Aprendendo Node.js",
        category: "JavaScript",
        body: "Este é o conteúdo do post...",
        comments: 4
    }
    res.render('blogpost', {post});
})

app.get('/', (req, res) => {

    const user = {
        name: "Rai",
        surname: "Rodrigues",
        age: 21
    }

    const palavra = "teste";

    const auth = false;

    const approved = true;

    //nome igual user: user, pode ser apenas user
    res.render('home', {user: user, palavra, auth, approved});
});

app.listen(PORT, ()=> {
    console.log(`App funcionando`)
});