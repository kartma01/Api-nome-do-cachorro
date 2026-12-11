const banco = []

class RepositoryCachorro {
    Adicionar(nome,raca){
        const novoCachorro = {
        nome,
        raca      
    };
        banco.push(novoCachorro)
        return novoCachorro
  }
}


module.exports = RepositoryCachorro