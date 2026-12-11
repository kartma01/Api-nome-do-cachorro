const express = require('express')
const ControladoCachorro = require('../controladores/cachorro')

const controle = new ControladoCachorro

const rota = express.Router();

rota.post('/cadastro', controle.Adicionar)


module.exports = rota;