const RepositoryCachorro = require('../repository/cachorro')

const repo = new RepositoryCachorro();

class servicoCachorro {
    PegarTodos(req, res) {
    }

    Consultar(nome) {
       return repo.Consultar(nome)
    }

    Adicionar(nome, raca) {
       return repo.Adicionar(nome,raca)
    }

    Altera(req, res) {
        
    }

    Deleta(req, res) {
        
    }

}

module.exports = servicoCachorro