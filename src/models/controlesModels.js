import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const encontreTodos = async() => {
    return await prisma.controles.findMany({
        orderBy: { id: 'asc'}
    });
}

export const encontreUm = async(id) => {
    return await prisma.controles.findUnique({
        where: { id: Number(id)}
    })
}

export const criar = async (dado) => {
    return await prisma.controles.create({
        data: {
            nome: dado.nome,
            tipo: dado.tipo,
            raca: dado.raca,
            idade: dado.idade,
            peso: dado.peso,
            proprietario: dado.proprietario,
            vacinado: dado.vacinado,

        }
    })
}

export const deletar = async (id) => {
    return await prisma.controles.delete({
        where: {id: Number(id)}
    })
}

export const atualizar = async(id, dado) => {
    return await prisma.controles.update({
        where: {id: Number(id)},
        data: {
            ...(dado.nome &&{nome: dado.nome}),
            ...(dado.tipo &&{tipo: dado.tipo}),
            ...(dado.raca &&{raca: dado.raca}),
            ...(dado.idade &&{idade: dado.idade}),
            ...(dado.peso &&{peso: dado.peso}),
            ...(dado.proprietario &&{proprietario: dado.proprietario}),
            ...(dado.vacinado &&{vacinado: dado.vacinado})
        }
    })
}