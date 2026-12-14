const express = require('express')
const ControladoCachorro = require('../controladores/cachorro')

const controle = new ControladoCachorro

const rota = express.Router();

rota.post('/cadastro', controle.Adicionar)
rota.get('/consulta/:nome', controle.Consultar)
rota.post('/atualizar', controle.Atualizar)
rota.get('/deletar/:id', controle.Deleta)


module.exports = rota;