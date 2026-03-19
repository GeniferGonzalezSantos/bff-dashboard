export const fetchBalance = async () => {
  return { valor: 2500 }
}

export const fetchLimit = async () => {
  return { valor: 1000 }
}

export const fetchTransactions = async () => {
  return [
    { id: 1, descricao: "Mercado", valor: -200 },
    { id: 2, descricao: "Salário", valor: 3000 }
  ]
}