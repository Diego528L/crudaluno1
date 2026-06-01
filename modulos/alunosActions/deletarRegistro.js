"use server"
import { prisma } from  '../../lib/prisma.js';

export async function deletarRegistro(id){
    console.log(
        "\x1b[33m%s\x1b[0m",
       ' Deletando aluno ID:${id}'
    );
    console.log(
         "\x1b[33m%s\x1b[0m",
         '${new Data().toLocaleString()}'
        );
    const alunoDeletado = await prisma.aluno.delete({
        where:{
            id,
        },
    }); 
    if (AlunoDeletado){ 
    console.log(
        "\x1b[32m%s\x1b[0m",
        'Aluno deletado com sucesso!'
    );  
}else {
    console.log(
    "\x1b[31m%s\x1b[0m",
    'Erro ao deletar aluno!'
);
}
return alunoDeletado;
}