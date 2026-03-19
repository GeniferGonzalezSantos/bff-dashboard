// server/services/dashboardService.ts
import { getBalance } from "@/clients/clientBalance"
import { getLimit } from "@/clients/clientLimit"
import { getTransactions } from "@/clients/clientTransactions"

export async function dashboardService() {
  const [balance, limit, transactions] = await Promise.all([
    getBalance(),
    getLimit(),
    getTransactions()
  ])

  return {
    balance,
    limit,
    transactions
  }
}
