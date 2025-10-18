const express = require('express');
const router = express.Router();

const path = require('path');

router.use(
    express.urlencoded({
        extended: true,
    })
);

router.use(express.json());

const basePath = path.join(__dirname, '../template');

router.get('/add', (req, res) => {
    res.sendFile(`${basePath}/form.html`)
})


router.post('/save', (req, res) => {
    console.log(req.body);

    const name = req.body.name;
    const age = req.body.age;

    console.log(`O nome do usuário é ${name}  e ele tem ${age} anos.`);

    res.sendFile(`${basePath}/form.html`);
});

module.exports = router;
