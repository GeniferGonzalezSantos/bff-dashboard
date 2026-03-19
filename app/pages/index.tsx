"use client"

import { DashboardView } from "@/pages/dashboard/DashboardView"
import { useDashboard } from "@/hooks/useDashboard"

export default function Home() {
  const { data, error, isLoading } = useDashboard()

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12 text-slate-900">
        <p className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700 shadow-sm">
          {error}
        </p>
      </main>
    )
  }

  if (isLoading || !data) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12 text-slate-900">
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Carregando dashboard...</p>
        </div>
      </main>
    )
  }

  return <DashboardView data={data} />
}
