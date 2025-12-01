import * as controlesModels from './../models/controlesModels.js'

export const listarTodos = async (req, res) => {
    try {
        const controles = await controlesModels.encontreTodos();



        if(!controles || controles.leght === 0){
            res.status(404).json({
                total: 0,
                mensagem: 'Não há controles na lista',
                controles
            })
        }

        res.status(200).json({
            total:controles.lenght,
            mensagem: 'Lista controles',
            controles
        })


    } catch (error) {
        res.status(500).json({
            erro: 'Erro interno de servidor',
            detalhes: error.message,
            status: 500
        });
    }
}

export const especies = async (req, res) => {
    try {
        const especies = (req.params.especies);
        const controles = await controlesModels.especies(especies);

        if(!controles){
            return res.status(404).json({
                erro:"Especie não encontrada",
                mensagen: "Verifique o id da especie",
                especies: especies
            })
        }

        res.status(200).json({
            message: 'Especie encontrada',
            controles
        })
    } catch (error) {
        res.status(500).json({
            erro: `Erro interno de servidor`,
            detalhes: error.message,
            status:500
        })
    }
}

export const raca = async( req, res) => {
    try {
        const raca = (req.params.raca);
        const controles = await controlesModels.raca(raca);

        if(!controles){
            return res.status(404).json({
                erro: 'Controle não encontrado',
                mensagem: "verifique o id da raça",
                id: id
            })
        }

        res.status(200).json({
            message: "Controle encontrado",
            controles
        })
    } catch (error) {
        res.status(500).json({
            erro:'Erro interno  de servidor',
            detalhes: error.message,
            status: 500
        })
    }
}

export const vacinacao = async(req, res) => {
    try {
        const vacinacao = (req.params.vacinacao);
        const controles = await controlesModels.vacinacao(vacinacao)

        if(!controles){
            return res.satatus(404).json({
                erro: 'Controle não encontrado',
                mensagem: "Verifique o id da vacinação",
                id: id
            })
        }

        res.status(200).json({
            message: "Controle encontrado",
            controles
        })
    } catch (error) {
        res.status(500).json({
            erro: 'erro interno de servidor',
            detalhes: error.message,
            status: 500
        })
    }
}

export const listarUm = async(req, res) => {
    try {
        const id = parseInt(req.params.id);
        const controle = await controlesModels.encontreUm(id);

        if(!controle){
            return res.status(404).json({
                erro:'Controle não encontrado',
                mensagem: 'Verifique o id do controle',
                id: id
            })
        }

        res.status(200).json({
            message: "Controle encontrado",
            controle
        })
    } catch (error) {
        res.status(500).json({
            erro: 'Erro interno do servidor',
            detalhes: error.message,
            status:500
        })
    }
}

export const criar = async (req, res) => {
    try {
        const{nome,tipo,  raca, idade, peso, proprietario, vacinado} = req.body;
        const dado = req.body;
        const camposObrigatórios = ['nome, tipo, raca, idade, peso, proprietario, vacinado'];

        const faltando = camposObrigatórios.filter((campo) => !dado[campo]);

        if(!faltando.length > 0) {
            return res.status(400).json({
                erro:`Os seguintes campos são obrigatórios: ${faltando.join(", ")}`
            });
        }

        const controleNovo = await controlesModels.criar(req.body);

        if(idade.lenght <0 || idade.lenght > 30){
            res.status(400).json({
                message: "A idade deve estar entre 0 e 30 anos"
            })
        }

        res.status(200).json({
            mensagem:"Controle criado com sucesso",
            controle: controleNovo,
        });


    } catch (error) {   
        res.stauts(500).json({
            erro: "Erro ao criar controle",
            detalhes: error.message,
        });
    }
};

export const deletar = async(req, res) => {
    try {
        const id = parseInt(req.params.id);

        const controleExiste = await controlesModels.encontreUm(id);

        if(!controleExiste) {
            return res.status(404).json({
                erro: "Controle não encontrado com esse id",
                id: id,
            });
        }

        await controlesModels.deletar(id);

        res.status(200).json({
            mensagem: "Controle apagado com sucesso",
            controleRemovido: controleExiste
        });


    } catch (error) {
        res.status(500).json({
            erro: "Erro ao apagar controle",
            detalhes: error.message,
        });
    }
};

export const atualizar = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const dados = req.body;

        const controleExiste = await controlesModels.encontreUm(id);

        if(!controleExiste) {
            return res.status(404).json({
                erro: "Controle não existe",
                id: id,
            })
        }

        const controleAtualizado = await controlesModels.atualizar(id, dados);

        res.status(200).json({
            mensagem: "Controle atualizado com sucesso",
            controle: controleAtualizado
        });


    } catch (error) {
        res.status(500).json({
            erro: "Erro ao atualizar controle",
            detalher: error.message,
        })
    }
}