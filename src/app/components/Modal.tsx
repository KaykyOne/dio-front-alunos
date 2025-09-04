import React, { ReactNode } from "react"

type ModalProps = {
  children: ReactNode   // conteúdo dentro do modal
  onClose: () => void   // função para fechar
}

export default function Modal({ children, onClose }: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="flex flex-col p-5 gap-3 bg-[#171717] w-[400px] rounded-lg relative text-white aparecer">
        {children}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 bg-red-700 text-white px-3 py-1 rounded-full hover:bg-red-800 transition cursor-pointer"
        >
          X
        </button>
      </div>
    </div>
  )
}
