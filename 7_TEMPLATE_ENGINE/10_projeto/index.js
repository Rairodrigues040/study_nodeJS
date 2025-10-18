const express = require('express');
const exphbs = require('express-handlebars');

const app = express();
const port = 3000;

app.engine('handlebars', exphbs.engine());
app.set('view engine', 'handlebars');

app.get('/', (req, res) => {

    const user = [{
        name: "Raí",
        age: 20,
        jog: "developer"
    },
    {
        name: "Luana",
        age: 19,
        jog: "Doctor"
    },
    {
        name: "Mariana",
        age: 21,
        jog: "lawyer"
    }
]
    res.render('home', {user});
});

app.listen(port, ()=> {
    console.log(`Servidor rodando em http://localhost:${port}`);
})