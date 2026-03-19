"use client"

import { useEffect, useState } from "react"
import type { Dashboard } from "@/types/dashboard"

interface UseDashboardResult {
  data: Dashboard | null
  error: string | null
  isLoading: boolean
}

export function useDashboard(): UseDashboardResult {
  const [data, setData] = useState<Dashboard | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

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
      } finally {
        setIsLoading(false)
      }
    }

    loadDashboard()
  }, [])

  return { data, error, isLoading }
}
