import { fetchBalance } from "@/lib/mocks"

export async function getBalance() {
  const data = await fetchBalance()
  return data.valor
}