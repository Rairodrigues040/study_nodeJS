const express = require('express');
const app = express();

const path = require('path');

const users = require('./users');

const port = 4000;

app.use('/users', users);

const basePath = path.join(__dirname, 'template');

app.get('/', (req, res) => {
    res.sendFile(`${basePath}/index.html`);
})

app.listen(port, () => {
    console.log(`App rodando na porta ${port}`);
})