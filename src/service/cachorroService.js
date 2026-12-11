const RepositoryCachorro = require('../repository/cachorro')

const repo = new RepositoryCachorro();

class servicoCachorro {
    PegarTodos(req, res) {
    }

    PegarUm(req, res) {
       
    }

    Adicionar(nome, raca) {
       return repo.Adicionar
    }

    Altera(req, res) {
        
    }

    Deleta(req, res) {
        
    }

}

module.exports = servicoCachorro