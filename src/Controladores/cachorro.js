const serviceCachorro = require('../service/cachorroService')

const service = new serviceCachorro()

class ControleCachorro {
    ConsultarTodos(req, res) {
    
    }

    Consultar(req, res) {
        try {
            const {nome} = req.params

            const resultado = service.Consultar(nome)

        res.status(201).json(resultado)
        } catch (error){
            res.status(500).json({mensagem: `Não foi possível Achar: ${error.message}`})
        }
    }

    Adicionar(req, res) {
       try {
            const nome = req.body.nome
            const raca = req.body.raca

            if (!nome || !raca) {
         throw new Error("Nome e raça são obrigatórios!");
        }

            service.Adicionar(nome,raca)
            res.status(201).json({mensagem: `O cachorro ${nome}, da raça ${raca}, foi cadastrado com sucesso!`
      });
        } catch (error){
            res.status(500).json({mensagem : `Não foi possível cadastrar: ${error.message}`})
        };
    }

    Altera(req, res) {
        
    }

    Deleta(req, res) {
        
    }

}

module.exports = ControleCachorro