import Link from "next/link"

export default function Home() {
  return (
    <main className="space-y-2 p-8">
      <h1 className="text-2xl font-bold">Loja de carros</h1>
      <Link href="/carros" className="underline">
        Ir para os carros
      </Link>
    </main>
  )
}
