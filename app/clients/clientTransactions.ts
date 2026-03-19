import { fetchTransactions } from "@/lib/mocks"

export async function getTransactions() {
  const data = await fetchTransactions()
  return data.map((t) => ({
    id: t.id,
    descricao: t.descricao,
    valor: t.valor
  }))
}