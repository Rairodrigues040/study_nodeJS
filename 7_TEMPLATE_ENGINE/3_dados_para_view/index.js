const express = require('express');
const exphbs = require('express-handlebars');

const app = express();
const PORT = 3000;

app.engine('handlebars', exphbs.engine())
app.set('view engine', 'handlebars');

app.get('/', (req, res) => {

    const user = {
        name: "Rai",
        surname: "Rodrigues",
        age: 21
    }

    const palavra = "teste";

    //nome igual user: user, pode ser apenas user
    res.render('home', {user: user, palavra});
});

app.listen(PORT, ()=> {
    console.log(`App funcionando`)
});