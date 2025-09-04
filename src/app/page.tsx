"use client"
import React, { useState } from "react";
import Button from "./components/Button";
import Input from "./components/Input";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [senha, setSenha] = useState<string>("");


  const aguardar = async () => { await new Promise(resolve => setTimeout(resolve, 2000)); }
  const login = async () => {
    setLoading(true);
    try {
      await aguardar()
      router.push('/home');
    } catch (ex) {
      console.log(ex);
    }
    finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-screen w-screen justify-center items-center">
      <div className="flex flex-col p-2 w-[50%] justify-center items-center gap-4 aparecer">
        <h1 className="text-6xl">Login</h1>
        <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" />
        <Input value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Senha" type="password" />
        <Button onClick={() => login()} loading={loading}>
          Avançar
        </Button>
      </div>
    </div>
  );
}

