"use client"

import { useEffect, useState } from "react"
import type { Dashboard } from "@/types/dashboard"

export default function Home() {
  const [data, setData] = useState<Dashboard | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadDashboard() {
      try {
        const res = await fetch("/api/dashboard")

        if (!res.ok) {
          throw new Error(`Falha ao carregar dashboard: ${res.status}`)
        }

        const result: Dashboard = await res.json()
        setData(result)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erro inesperado ao carregar dashboard")
      }
    }

    loadDashboard()
  }, [])

  if (error) return <p>{error}</p>
  if (!data) return <p>Loading...</p>

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Saldo: {data.balance}</p>
      <p>Limite: {data.limit}</p>

      <h2>Transações</h2>
      <ul>
        {data.transactions.map((t) => (
          <li key={t.id}>
            {t.descricao} - {t.valor}
          </li>
        ))}
      </ul>
    </div>
  )
}
