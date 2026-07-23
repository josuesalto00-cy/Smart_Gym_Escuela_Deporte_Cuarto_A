import { useEffect, useState } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import { adminService } from "../../../services/adminService"
import type { AdminReportDashboard } from "../types/admin.types"
import { Bar, Doughnut } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js"
import styles from "./AdminReports.module.css"

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend)

export default function AdminReports() {
  const { setTitle } = useTopBar()
  const [reports, setReports] = useState<AdminReportDashboard[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setTitle("Reportes", "Resumen de métricas del sistema")
  }, [setTitle])

  useEffect(() => {
    adminService.getReportesDashboard()
      .then(({ data }) => {
        setReports(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error("[AdminReports] Error loading reports:", err)
        setError("No se pudieron cargar los reportes.")
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className={styles.page}>
        <p className={styles.loading}>Cargando reportes...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.page}>
        <p className={styles.loading}>{error}</p>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        {reports.map((report) => (
          <div key={report.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <h3 className={styles.cardTitle}>{report.titulo}</h3>
                <p className={styles.cardDesc}>{report.descripcion}</p>
              </div>
              <span className={styles.metrica}>{report.metrica}</span>
            </div>
            <div className={styles.chartContainer}>
              {report.tipo === "bar" ? (
                <Bar
                  data={report.chartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                      x: { grid: { display: false }, ticks: { font: { size: 11 } } },
                      y: { grid: { color: "#e5e7eb" }, ticks: { font: { size: 11 }, stepSize: 1 } },
                    },
                  }}
                />
              ) : (
                <Doughnut
                  data={report.chartData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: "bottom", labels: { padding: 12, font: { size: 11 } } } },
                  }}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
