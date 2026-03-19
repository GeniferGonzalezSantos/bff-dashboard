import { getDashboard } from "@/server/controllers/dashboardController"

export async function GET() {
  return getDashboard()
}
