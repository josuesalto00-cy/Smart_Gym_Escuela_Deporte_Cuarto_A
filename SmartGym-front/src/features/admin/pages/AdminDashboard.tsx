import { useEffect } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import { useAdminStats } from "../hooks/useAdminStats"
import { ROLE_LABELS, ROLE_BADGE_VARIANT } from "../types/admin.types"
import StatsCard from "../components/StatsCard"
import Badge from "../../../components/ui/Badge"
import { Users, CalendarCheck, UserPlus, TrendingUp } from "lucide-react"
import styles from "./AdminDashboard.module.css"

export default function AdminDashboard() {
  const { setTitle } = useTopBar()
  const { stats, loading } = useAdminStats()

  useEffect(() => {
    setTitle("Dashboard", "Vista general del sistema")
  }, [setTitle])

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.statsGrid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className={styles.skeletonCard}>
              <div className={styles.skeletonLine} style={{ width: "60%", height: 16 }} />
              <div className={styles.skeletonLine} style={{ width: "40%", height: 28 }} />
            </div>
          ))}
        </div>
        <div className={styles.chartsRow}>
          <div className={styles.skeletonChart}>
            <div className={styles.skeletonLine} style={{ width: "50%", height: 16 }} />
            <div className={styles.skeletonCircle} />
          </div>
          <div className={styles.skeletonChart}>
            <div className={styles.skeletonLine} style={{ width: "50%", height: 16 }} />
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={styles.skeletonLine} style={{ width: "100%", height: 14 }} />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      {loading && <div style={{ textAlign: "center", padding: "2rem", opacity: 0.6 }}>Cargando estadísticas...</div>}

      <div className={styles.statsGrid}>
        <StatsCard label="Total usuarios" value={stats.totalUsuarios} icon={<Users size={20} />} color="primary" />
        <StatsCard label="Usuarios activos" value={stats.usuariosActivos} icon={<TrendingUp size={20} />} color="success" trend={{ value: 12, positive: true }} />
        <StatsCard label="Nuevos este mes" value={stats.usuariosNuevosMes} icon={<UserPlus size={20} />} color="info" />
        <StatsCard label="Planes de entrenamiento" value={stats.totalReservasMes} icon={<CalendarCheck size={20} />} color="warning" trend={{ value: 8, positive: true }} />
      </div>

      <div className={styles.chartsRow}>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Asistencia promedio</h3>
          <div className={styles.gaugeContainer}>
            <div className={styles.gauge}>
              <svg viewBox="0 0 120 120" className={styles.gaugeSvg}>
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-border)" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="50" fill="none"
                  stroke="var(--color-primary)" strokeWidth="10"
                  strokeDasharray={`${(stats.asistenciaPromedio / 100) * 314} 314`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                />
              </svg>
              <span className={styles.gaugeValue}>{stats.asistenciaPromedio}%</span>
            </div>
          </div>
        </div>

        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Distribución de roles</h3>
          <div className={styles.roleList}>
            {Object.entries(stats.distribucionRoles).map(([role, count]) => (
              <div key={role} className={styles.roleRow}>
                <Badge variant={ROLE_BADGE_VARIANT[role as keyof typeof ROLE_BADGE_VARIANT]} size="sm">
                  {ROLE_LABELS[role as keyof typeof ROLE_LABELS]}
                </Badge>
                <span className={styles.roleCount}>{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
