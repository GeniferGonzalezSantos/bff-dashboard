import { fetchLimit } from "@/lib/mocks"

export async function getLimit() {
  const data = await fetchLimit()
  return data.valor
}