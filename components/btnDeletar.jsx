'use client';

import { deletarRegistro } from '@/modulos/alunosActions/deletarRegistro';
import { useRouter } from 'next/navigation';

export default function DeleteButton({ id }) {
  const router = useRouter();

  async function handleDelete() {
    const res = await deletarRegistro(id);

  }

  return (
    <button
      onClick={handleDelete}
      className="bg-red-500 hover:bg-red-600 transition text-white px-3 py-1.5 rounded-lg text-sm"
    >
      Deletar
    </button>
  );
}