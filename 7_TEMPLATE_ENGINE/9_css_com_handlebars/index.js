const express = require('express');
const exphbs = require('express-handlebars');

const app = express();
const PORT = 3000;

const hbs = exphbs.create({
    partialsDir: ['views/partials'],
})

app.engine('handlebars', hbs.engine)
app.set('view engine', 'handlebars');

app.use(express.static('public'))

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

app.get('/blog', (req, res) => {
    const posts = [
        {
            title: "Aprendendo Node.js",
            category: "JavaScript",
            body: "Teste",
            comments: 4
        },
        {
            title: "Aprendendo Kotlin",
            category: "Kotlin",
            body: "Teste",
            comments: 3
        },
        {
            title: "Aprendendo Java",
            category: "Java",
            body: "Teste",
            comments: 2
        }
    ]

    res.render('blog', {posts});
});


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