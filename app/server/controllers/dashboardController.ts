// server/controllers/dashboardController.ts
import { dashboardService } from "@/services/dashboardService"

type DashboardResponse = Awaited<ReturnType<typeof dashboardService>>

export async function getDashboard(): Promise<Response> {
  try {
    const data: DashboardResponse = await dashboardService()
    return Response.json(data, { status: 200 })
  } catch {
    return Response.json({ error: "Erro no BFF" }, { status: 500 })
}
}
