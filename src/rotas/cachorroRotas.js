const express = require('express')
const ControladoCachorro = require('../controladores/cachorro')

const controle = new ControladoCachorro

const rota = express.Router();

rota.get('/consulta', controle.ConsultarTodos)
rota.post('/cadastro', controle.Adicionar)
rota.get('/consulta/:nome', controle.Consultar)
rota.put('/atualizar', controle.Atualizar)
rota.delete('/deletar/:id', controle.Deleta)


module.exports = rota;