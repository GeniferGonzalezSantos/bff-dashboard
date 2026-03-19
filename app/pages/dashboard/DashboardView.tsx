"use client"

import type { Dashboard } from "@/types/dashboard"
import { Accordion } from "@/components/dashboard/Accordion"

interface DashboardViewProps {
  data: Dashboard
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

export function DashboardView({ data }: DashboardViewProps) {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-900">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 px-6 py-7">
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            Visão geral da conta
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Acompanhe saldo, limite disponível e transações recentes em uma interface simples e objetiva.
          </p>
        </header>

        <section className="space-y-4">
          <Accordion
            title="Saldo"
            subtitle="Valor disponível para movimentação imediata."
            value={formatCurrency(data.balance)}
            defaultOpen
          >
            <div className="rounded-2xl bg-emerald-50 px-4 py-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-700">Saldo atual</p>
              <p className="mt-2 text-3xl font-semibold text-emerald-900">
                {formatCurrency(data.balance)}
              </p>
            </div>
          </Accordion>

          <Accordion
            title="Limite"
            subtitle="Crédito adicional separado do saldo."
            value={formatCurrency(data.limit)}
          >
            <div className="rounded-2xl bg-amber-50 px-4 py-4">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-amber-700">Limite disponível</p>
              <p className="mt-2 text-3xl font-semibold text-amber-900">
                {formatCurrency(data.limit)}
              </p>
            </div>
          </Accordion>

          <Accordion
            title="Transações"
            subtitle="Histórico recente da conta."
            value={`${data.transactions.length} itens`}
          >
            <ul className="space-y-3">
              {data.transactions.map((transaction) => (
                <li
                  key={transaction.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">{transaction.descricao}</p>
                  </div>
                  <span className="text-sm font-semibold text-slate-700">
                    {formatCurrency(transaction.valor)}
                  </span>
                </li>
              ))}
            </ul>
          </Accordion>
        </section>
      </div>
    </main>
  )
}
