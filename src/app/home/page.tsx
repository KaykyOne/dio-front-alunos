"use client"

import React, { useState, useEffect, ReactNode } from 'react'
import Input from '../components/Input'
import api from '../api'
import Modal from '../components/Modal';
import Aluno from '../class/Aluno';
import { ToastContainer, toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from "framer-motion";

export default function Page() {
  const router = useRouter()
  const [alunos, setAlunos] = useState<Aluno[]>([])
  const [modalContent, setModalContent] = useState<boolean>(false)
  const [pesquisa, setPesquisa] = useState<string>("");

  const [id, setId] = useState<number | undefined>(undefined);
  const [nome, setNome] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [idade, setIdade] = useState<string>("");


  const buscar = async () => {
    const response = await api.get<Aluno[]>("/alunos")
    setAlunos(response.data)
  }

  const excluir = async (id: number) => {
    const response = await api.delete<Aluno[]>(`/alunos/${id}`)
    toast.success("Excluido com sucesso!");
    await buscar();
  }

  const cadastrar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !email || !idade) return;
    const aluno = new Aluno(nome, email, Number(idade));
    console.log(aluno);
    const response = await api.post<Aluno>("/alunos", aluno)
    if (response.data) {
      toast.success("Cadastrado com sucesso!");
      fechar();
      await buscar();
    } else {
      toast.error("Erro ao cadastrar!");
    }
  }

  const editar = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(id)
    if (!nome || !email || !idade) return;
    const aluno = new Aluno(nome, email, Number(idade), id);
    const response = await api.put<Aluno>("/alunos", aluno)
    if (response.data) {
      toast.success("Editado com sucesso!");
      fechar();
      await buscar();
    } else {
      toast.error("Erro ao editar!");
    }
  }

  useEffect(() => {
    buscar()
  }, [])

  const carregarAluno = (aluno: Aluno) => {
    console.log(aluno);
    setId(aluno.id);
    setNome(aluno.nome);
    setEmail(aluno.email);
    setIdade(String(aluno.idade));
    formAluno();
  }

  const render = (aluno: Aluno) => {
    return (
      <div
        key={aluno.id}
        className="bg-[#1f1f1f] rounded-2xl p-6 shadow-md hover:shadow-xl transition transform hover:-translate-y-1"
      >
        <h2 className="text-xl font-bold mb-2 capitalize">{aluno.nome}</h2>
        <p className="text-gray-300 text-sm mb-1"> {aluno.email}</p>
        <p className="text-gray-400 text-sm"> {aluno.idade} anos</p>
        <div className='w-full flex flex-col gap-2 mt-5'>
          <button
            onClick={() => carregarAluno(aluno)}
            className='p-2 rounded-full bg-amber-700 text-white flex justify-center items-center gap-2 cursor-pointer hover:bg-amber-900 transition duration-300'>
            Editar
            <span className="material-icons">
              edit
            </span>
          </button>
          <button
            onClick={() => excluir(Number(aluno.id))}
            className='p-2 rounded-full bg-red-700 text-white flex justify-center items-center gap-2 cursor-pointer hover:bg-red-900 transition duration-300'>
            Excluir
            <span className="material-icons">
              delete
            </span>
          </button>
        </div>
      </div>
    )
  }

  const formAluno = () => {
    setModalContent(true)
  }

  const fechar = () => {
    setModalContent(false);
    setNome("");
    setEmail("");
    setId(undefined);
    setIdade("");
  }

  const alunosPesquisados = alunos.filter(item => (item.nome).includes(pesquisa))

  return (
    <div className="w-screen min-h-screen flex flex-col items-center justify-start p-6 gap-10 bg-[#121212] text-white">

      <div className="w-[80%] bg-[#181818] h-[60px] rounded-full flex gap-2 px-8 justify-between items-center shadow-lg aparecer">
        <Input placeholder="Pesquise aqui!" value={pesquisa} onChange={(e) => setPesquisa(e.target.value)} />
        <div className="flex gap-3">
          <button
            onClick={formAluno}
            className="bg-blue-700 hover:bg-blue-800 transition text-white px-6 py-2 rounded-full shadow-md cursor-pointer flex gap-2 justify-center items-center">
            Novo Aluno
            <span className="material-icons">
              add
            </span>
          </button>
          <button
            onClick={() => router.back()}
            className="bg-red-700 hover:bg-red-800 transition text-white px-6 py-2 rounded-full shadow-md cursor-pointer flex gap-2 justify-center items-center">
            Sair
            <span className="material-icons">
              exit_to_app
            </span>
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="w-[80%] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 aparecer">
        {alunosPesquisados.map((aluno) =>
          <motion.div
            key={aluno.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {render(aluno)}
          </motion.div>
        )}
      </div>

      {
        modalContent && (
          <Modal onClose={() => fechar()}>
            <form onSubmit={id ? editar : cadastrar}>
              <h1 className='text-2xl font-bold'>
                {id ? "Editar Aluno" : "Cadastrar Aluno"}
              </h1>
              <Input value={nome} onChange={(e) => setNome(e.target.value)} placeholder='Nome' type='text' />
              <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' type='email' />
              <Input value={idade} onChange={(e) => setIdade(e.target.value)} placeholder='idade' type='number' />
              <button className='bg-green-800 text-white p-3 w-full rounded-full flex justify-center items-center gap-3 cursor-pointer hover:bg-green-950 transition duration-300'>
                Confirmar
                <span className="material-icons">
                  check
                </span>
              </button>
            </form>
          </Modal>
        )
      }
      <ToastContainer
        theme='colored'
        closeOnClick={true}
        limit={2} />
    </div >
  )
}
