const banco = []


class RepositoryCachorro {
    Adicionar(nome,raca){
        const novoCachorro = {
        id: banco.length + 1,
        nome,
        raca      
    };
        banco.push(novoCachorro)
        return novoCachorro
  }

  Consultar(nome){
    const repetidos = []
    for (let i = 0; i < banco.length; i++){
        if (nome.toLowerCase() === banco[i].nome.toLowerCase()) {
            repetidos.push(banco[i]);
        }      
    }
    if (repetidos.length > 0){
        return repetidos
    }else {
     return 'Não possuir nenhum cachorro com esse nome'
    }
  }

  Atualizar(index,nome,raca){
    for (let i = 0; i < banco.length; i++){
        if (banco[i].id == index){
            if (nome){
                banco[i].nome = nome

            } 
            
            if (raca) {
                banco[i].raca = raca
            } 
            if (nome || raca){
                return `Troca realizado com sucesso`
            }
            
        }
    }

    return `Não existe esse ID no nosso banco de dados`

  }


}


module.exports = RepositoryCachorro