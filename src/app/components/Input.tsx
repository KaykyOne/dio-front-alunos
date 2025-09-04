import React from 'react'

type InputProps = {
  value: string | number | undefined
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  type?: string
}

export default function Input({value, onChange, placeholder = "digite aqui!", type = "text" }: InputProps) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className='w-full max-w-[300px] bg-[#181818] focus:outline-none rounded-full p-3 focus:border-0 '
      type={type} />
  )
}
