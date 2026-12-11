//IMPORTANDO O EXPRESS 
const express = require('express');
//IMPORTANDO A NOSSA ROTA DE NOME PARA O CACHORRO
const rota = require('./src/routes/cachorroRotas');

//CRIANDO O APP DA EXPRESS
const app = express();
//CRIANDO A NOSSA PORTA PARA O SERVIDOR
const port = 3000;

app.use(express.json());

app.use(rota);

//CRIANDO NOSSO SERVIDOR
app.listen(port,() => {
    console.log(`sERVIDOR RODANDO NA PORTA ${port}`)
})