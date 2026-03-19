export interface Dashboard {
  balance: number
  limit: number
  transactions: {
    id: number
    descricao: string
    valor: number
  }[]
}