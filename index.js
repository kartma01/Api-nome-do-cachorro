//IMPORTANDO O EXPRESS 
const express = require('express');
//IMPORTANDO A NOSSA ROTA DE NOME PARA O CACHORRO
const rota = require('./src/rotas/cachorroRotas.js');

//CRIANDO O APP DA EXPRESS
const app = express();
//CRIANDO A NOSSA PORTA PARA O SERVIDOR
const port = 3000;

app.use(express.json());

app.use(rota);

//CRIANDO NOSSO SERVIDOR
app.listen(port,() => {
    console.log(`SERVIDOR RODANDO NA PORTA ${port}`)
})