const express = require('express')
const ControladoCachorro = require('../Controladores/cachorro')

const controle = new ControladoCachorro

const rota = express.rota();

rota.get