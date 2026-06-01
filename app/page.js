export const dynamic = "force-dynamic";  
import DeleteButton from "../components/btnDeletar"
import AlunoForm from "../components/alunoForm"
import BaseModal from "../components/BaseModal"
import Dashboard from "@/components/dashboard";
import Relatorio from "../components/btnRelatorio"
import { Get_All_Registros } from "@/modulos/alunosActions/pegarTodos";
import ToastProvider from "../components/ToastProvider";
import Swal from "sweetalert2"
import ModalEditar from "../components/modalEditar";

export default async function AlunosPage() {
  const alunos = await Get_All_Registros();
  
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <ToastProvider /> 
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-6 shadow-lg">
        <h1 className="mb-4 text-3xl font-bold text-slate-900">
          Cadastro do Aluno
        </h1>
        <p className="mb-6 text-slate-600">
          Cadastre novos alunos ou gerencie a lista existente.
        </p>
        <div className="flex md:flex-row justify-between items-center">
                  
                    <Dashboard />
                
                    <Relatorio />
                  
               </div>
                    
        <AlunoForm />

        {alunos && alunos.length > 0 && (
        <div className="mt-8 rounded-3xl bg-slate-100 p-6">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900">
            Alunos cadastrados
          </h2>
               
          <div className="overflow-x-auto">
            <table className="w-full table-auto text-black border-collapse rounded-lg bg-slate-200">
              <thead>
                <tr className="bg-slate-300">
                  <th className="border border-slate-400 px-4 py-2 text-left">
                    Nome
                  </th>
                  <th className="border border-slate-400 px-4 py-2 text-left">
                    Email
                  </th>
                  
                  <th className="border border-slate-400 px-4 py-2 text-left">
                    Sexo
                  </th>
                  <th className="border border-slate-400 px-4 py-2 text-left">
                    Matricula
                  </th>
                  <th className="border border-slate-400 px-4 py-2 text-left">
                    data da Matricula
                  </th>
                  <th className="border border-slate-400 px-4 py-2 text-left">
                    Turno
                  </th>
                  <th className="border border-slate-400 px-4 py-2 text-left">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody >
               {alunos.map((aluno) => (
                <tr
                key={aluno.id}
                className="border-b hover:bg-gray-50 transition" >
                  <td className="border border-slate-400 px-4 py-3 text-left">{aluno.nome}</td>
                  <td className="border border-slate-400 px-4 py-3 text-left">{aluno.email}</td>
                  <td className="border border-slate-400 px-4 py-3 text-left">{aluno.matricula}</td>
                  
                  <td className="border border-slate-400 px-4 py-3 text-left">{aluno.sexo}</td>
                  <td className="border border-slate-400 px-4 py-3 text-left">{aluno.dataMatricula}</td>
                  <td className="border border-slate-400 px-4 py-3 text-left">{aluno.turno}</td>

                  <td className="border border-slate-400 px-4 py-3 text-center">
                    <div className="flex justify-center gap-2">

                     <ModalEditar aluno ={aluno}/> 

                      <DeleteButton id={aluno.id} />

                    </div>

                    
                  </td>
                </tr>
               ))}
                

               </tbody>
            </table>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}   
