"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

// API do mockapi (projeto api-frontend, recurso carros)
const url = "https://6b077ff958419b87a43846f2.mockapi.io/carros"

type Carro = {
  id: string
  marca: string
  modelo: string
}

export default function Carros() {
  const [carros, setCarros] = useState<Carro[]>([])
  const [marca, setMarca] = useState("")
  const [modelo, setModelo] = useState("")
  const [editandoId, setEditandoId] = useState<string | null>(null)
  const [erro, setErro] = useState("")

  // LISTAR (GET)
  async function listar() {
    try {
      const resposta = await fetch(url)
      if (!resposta.ok) throw new Error()
      const dados: Carro[] = await resposta.json()
      setCarros(dados)
    } catch {
      setErro("Erro ao carregar os carros")
    }
  }

  // busca a lista uma vez, quando a página abre ([] = só na primeira vez)
  // (escrito com .then em vez de chamar listar(), senão o ESLint reclama)
  useEffect(() => {
    fetch(url)
      .then((resposta) => resposta.json())
      .then((dados: Carro[]) => setCarros(dados))
      .catch(() => setErro("Erro ao carregar os carros"))
  }, [])

  // CADASTRAR (POST) ou ALTERAR (PUT): só muda o endereço e o método
  async function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault() // não recarrega a página
    if (!marca.trim() || !modelo.trim()) {
      setErro("Preencha marca e modelo")
      return
    }
    const endereco = editandoId ? `${url}/${editandoId}` : url
    const metodo = editandoId ? "PUT" : "POST"
    try {
      const resposta = await fetch(endereco, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ marca: marca.trim(), modelo: modelo.trim() }),
      })
      if (!resposta.ok) throw new Error()
      limpar()
      listar() // busca de novo: a lista fica igual à API
    } catch {
      setErro("Erro ao salvar")
    }
  }

  // EXCLUIR (DELETE)
  async function excluir(id: string) {
    if (!confirm("Excluir este carro?")) return
    try {
      const resposta = await fetch(`${url}/${id}`, { method: "DELETE" })
      if (!resposta.ok) throw new Error()
      if (editandoId === id) limpar() // apagou o que estava editando
      listar()
    } catch {
      setErro("Erro ao excluir")
    }
  }

  // botão Editar: joga o carro no formulário
  function editar(carro: Carro) {
    setEditandoId(carro.id)
    setMarca(carro.marca)
    setModelo(carro.modelo)
    setErro("")
  }

  function limpar() {
    setEditandoId(null)
    setMarca("")
    setModelo("")
    setErro("")
  }

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-8">
      <h1 className="text-2xl font-bold">Carros</h1>

      <form onSubmit={salvar} className="space-y-3 rounded-lg border p-4">
        <input
          placeholder="Marca"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          className="w-full rounded border px-3 py-2"
        />
        <input
          placeholder="Modelo"
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
          className="w-full rounded border px-3 py-2"
        />
        <div className="flex gap-2">
          <Button type="submit">{editandoId ? "Salvar alteração" : "Cadastrar"}</Button>
          {editandoId && (
            <Button type="button" variant="outline" onClick={limpar}>
              Cancelar
            </Button>
          )}
        </div>
        {erro && <p className="text-destructive">{erro}</p>}
      </form>

      <table className="w-full border">
        <thead>
          <tr className="bg-muted">
            <th className="p-2 text-left">Marca</th>
            <th className="p-2 text-left">Modelo</th>
            <th className="p-2">Ações</th>
          </tr>
        </thead>
        <tbody>
          {carros.map((carro) => (
            <tr key={carro.id} className="border-t">
              <td className="p-2">{carro.marca}</td>
              <td className="p-2">{carro.modelo}</td>
              <td className="flex justify-end gap-2 p-2">
                <Button variant="outline" onClick={() => editar(carro)}>Editar</Button>
                <Button variant="destructive" onClick={() => excluir(carro.id)}>Excluir</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}
