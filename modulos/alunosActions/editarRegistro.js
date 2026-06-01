"use server";
 
import { prisma } from "@/lib/prisma.js";

export async function atualizarRegistro(id, dadosAluno) {

  try {
    console.log(

      "\x1b[36m%s\x1b[0m",
      'Atualizando aluno ID: {id}'
    );

      console.log(

        "\x1b[33m%s\x1b[0m",
        'Dados do aluno recebidos:', dadosAluno
      );

    const alunoAtualizado = 
    await prisma.aluno.update({

      where: {
        id: Number(id),
      },
      data: dadosAluno
    });
    
    return {
      success: true,
      message: "Aluno atualizado!",
      aluno: alunoAtualizado,
    };

  } catch (error) {

    console.error(error);

    return {

      success: false,

      error: "Erro ao atualizar aluno.",

    };

  }

}
 