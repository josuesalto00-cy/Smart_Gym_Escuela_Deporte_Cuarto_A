import { useState, useCallback, useEffect } from "react"
import { adminService } from "../../../services/adminService"
import type { AdminStats } from "../types/admin.types"

const EMPTY_STATS: AdminStats = {
  totalUsuarios: 0,
  usuariosActivos: 0,
  usuariosNuevosMes: 0,
  totalReservasMes: 0,
  asistenciaPromedio: 0,
  distribucionRoles: { ADMINISTRADOR: 0, USUARIO: 0, ENTRENADOR: 0, MEDICO: 0 },
}

export function useAdminStats() {
  const [stats, setStats] = useState<AdminStats>(EMPTY_STATS)
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    setLoading(true)
    const { data } = await adminService.getDashboardStats()
    setStats(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { stats, loading, refresh }
}
