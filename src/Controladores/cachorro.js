const serviceCachorro = require('../service/cachorroService')

const service = new serviceCachorro()

class ControleCachorro {

    ConsultarTodos  (req,res){
        const resultado = service.ConsultarTodos()
        res.status(200).json(resultado)
    }

    Consultar(req, res) {
        try {
            const {nome} = req.params

            const resultado = service.Consultar(nome)

        res.status(200).json(resultado)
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
            res.status(400).json({mensagem : `Não foi possível cadastrar: ${error.message}`})
        };
    }

    Atualizar(req, res) {
        try {
            const id = req.body.id
            const {nome,raca} = req.body
            if (id) { 
                const resultado = service.Atualizar(Number(id),nome,raca)
                res.status(404).json({mensagem: resultado})
            }else {res.status(400).json({mensagem: "FALTA DE IDS"})}
           
        } catch (error){
            res.status(500).json({mensagem: `Não foi possivel atualizar: ${error.message}`})
        }
    }

    Deleta(req, res) {
        try {
            const {id} = req.params
            const deleta = service.Deleta(id)

            res.status(200).json({mensagem: `${deleta}`})
        } catch (error){
            res.status(500).json({mensagem: `Não foi possivel Deleta: ${error.message}`})
        }
    }

}

module.exports = ControleCachorro