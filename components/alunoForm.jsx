'use client';
import { gravarRegistro } from '../modulos/alunosActions/gravarRegistro';
import { useRef } from 'react';
import { useRouter } from 'next/navigation';
import Btncadastrar from './btnCadastrar';
import { toast } from 'sonner';
 
export default function AlunoForm() {
  const router = useRouter();
  const formRef = useRef(null);
 
 
  async function handleAction(formData) {

    const res = await gravarRegistro(formData);
    

    if (res.success) {

      toast.success(res.message)
      formRef.current.reset();
      router.refresh();
    } else {
      alert(res.error);
    }
  }
   

 

  return (
    <form
      ref={formRef}
      action={handleAction}
      className="space-y-6 bg-slate-200 text-black rounded-2xl p-6 mb-8"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <label className="block text-slate-800 mb-1">Nome</label>
          <input
            id="nome"
            name="nome"
            type="text"
            placeholder="Digite o nome completo"
            required
            className="w-full rounded border border-slate-300 bg-white p-3 text-black"
          />
        </div>

        <div>
          <label className="block text-slate-800 mb-1">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="exemplo@gmail.com"
            required
            className="w-full rounded border border-slate-300 bg-white p-3 text-black"
          />
        </div>

        <div>
          <label className="block text-slate-800 mb-1">N. de Matrícula</label>
          <input
            id="matricula"
            name="matricula"
            type="text"
            placeholder="Ex: 000000"
            required
            className="w-full rounded border border-slate-300 bg-white p-3 text-black"
          />
        </div>

        <div>
          <label className="block text-slate-800 mb-1">Sexo</label>
          <select
            id="sexo"
            name="sexo"
            className= "w-full rounded border border-slate-300 bg-white p-3 text-black"
           required  >
            <option value=" ">Selecione</option>
            <option value="masculino">Masculino</option>
            <option value="feminino">Feminino</option>
            <option value="outro">Outro</option>  
           </select>
            
        </div>
      <div className="md:col-span-2 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label className="block text-slate-800 mb-1">Data da Matricula:</label>
          <input
            id="dataMatricula"
            name="dataMatricula"
            type="date"
            required
            className="w-full rounded border border-slate-300 bg-white p-3 text-black"
          />
        </div>
        <div>
          <label className="block text-slate-800 mb-1">Turno</label>
          <select
            id="turno"
            name="turno"
            className="w-full rounded border border-slate-300 bg-white p-3 text-black"
            required
          >
            <option value=" ">Selecione</option>
            <option value="manha">Manhã</option>
            <option value="tarde">Tarde</option>
            <option value="noite">Noite</option>
          </select>
        </div>
      </div>
      <div>
          <label className="block text-slate-800 mb-1">Curso</label>
          <input
            id="curso"    
            name="curso"
            type="text"
            placeholder="Ex: Análise e Desenvolvimento de Sistemas"
            required
            className="w-full rounded border border-slate-300 bg-white p-3 text-black"
          />
        </div>
      </div>

      <Btncadastrar />
      <button
        type="submit"
        className="w-full rounded bg-red-600 hover:bg-red-700 text-white p-3 transition"
      >
        Voltar
      </button>
    </form>
  );
}