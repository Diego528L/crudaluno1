"use server";
 
import { prisma } from "../../lib/prisma.js";
 
 
export async function gravarRegistro(formData) {
 
  // Extração e limpeza dos dados
  const nome = formData.get("nome")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const matricula = formData.get("matricula")?.toString().trim();
  const curso = formData.get("curso")?.toString().trim();
  const turno = formData.get("turno")?.toString().trim();
  const sexo = formData.get("sexo")?.toString().trim();
  const dataMatricula = formData.get("dataMatricula")?.toString().trim();

  
  const dados = {
    nome,
    email,
    matricula,
    curso,
    turno,
    sexo,
    dataMatricula,
    

  };
 
  

  console.log(
    "\x1b[34m%s\x1b[0m",
    `Server Action gravando registro... ${new Date().toLocaleString()}`
  );
 
  const registro = await prisma.aluno.create({
    data: dados,
  });
  

  return {
    success: true,
    message:"Aluno cadastrado com sucesso!",
    registro
  };
}
 

 