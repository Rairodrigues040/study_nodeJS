const express = require('express');

const router = express.Router();

const path = require('path');

router.use(
    express.urlencoded({
        extended: true,
    })
);

router.use(express.json())

const basePath = path.join(__dirname, '../template');

 router.get('/calcular', (req, res) => {
    res.sendFile(`${basePath}/formCalc.html`)
 })

 router.post('/save', (req, res) => {
    const num1 = parseFloat(req.body.num1);
    const num2 = parseFloat(req.body.num2);

    const sum = num1 + num2;
    const subtracao = num1 - num2;
    const multiplicacao = num1 * num2;
    const divisao = num1 / num2;

    console.log(`A soma é ${sum}, a subtração é ${subtracao}, a multiplicação é ${multiplicacao} e a divisão é ${divisao}`);
    
    res.sendFile(`${basePath}/formCalc.html`);

 })

 module.exports = router;