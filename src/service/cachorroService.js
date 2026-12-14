const RepositoryCachorro = require('../repository/cachorro')

const repo = new RepositoryCachorro();

class servicoCachorro {

    Consultar(nome) {
       return repo.Consultar(nome)
    }

    Adicionar(nome, raca) {
       return repo.Adicionar(nome,raca)
    }

    Atualizar(id,nome,raca ) {
        return repo.Atualizar(id,nome,raca)
    }

    Deleta(id) {
        return (repo.Deleta(id))
    }

}

module.exports = servicoCachorro