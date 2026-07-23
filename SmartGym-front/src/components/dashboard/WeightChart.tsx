import { useState } from "react"
import { Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  type ChartOptions,
} from "chart.js"
import type { MedicionCorporal } from "../../types/progress"
import styles from "./dashboard.module.css"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

interface WeightChartProps {
  mediciones?: MedicionCorporal[]
}

type Tab = "peso" | "grasa"

function getCSSVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

function hexToRGBA(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "short" })
}

export default function WeightChart({ mediciones = [] }: WeightChartProps) {
  const [tab, setTab] = useState<Tab>("peso")

  const hasData = mediciones.length > 0
  const sorted = [...mediciones].sort((a, b) => new Date(a.traFechaMedicion).getTime() - new Date(b.traFechaMedicion).getTime())

  const weeks = sorted.map((m) => formatDate(m.traFechaMedicion))
  const weights = sorted.map((m) => m.traPeso)
  const fatPcts = sorted.map((m) => m.traPorcentajeGrasa)

  const isPeso = tab === "peso"
  const data = isPeso ? weights : fatPcts
  const label = isPeso ? "kg" : "%"

  const badge = hasData
    ? `${(weights[weights.length - 1] - weights[0]).toFixed(1)} kg`
    : "Sin datos"

  const primary = getCSSVar("--color-primary") || "#EF4444"

  const chartData = {
    labels: weeks,
    datasets: [
      {
        data,
        borderColor: primary,
        backgroundColor: (ctx: { chart: { ctx: CanvasRenderingContext2D } }) => {
          const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, 220)
          g.addColorStop(0, hexToRGBA(primary, 0.2))
          g.addColorStop(1, hexToRGBA(primary, 0))
          return g
        },
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: primary,
        pointBorderColor: "transparent",
        borderWidth: 2,
      },
    ],
  }

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.parsed.y} ${label}`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: getCSSVar("--color-text-tertiary") || "#9CA3AF", font: { size: 11 } },
        border: { display: false },
      },
      y: {
        grid: { color: getCSSVar("--color-border") || "#E5E7EB" },
        ticks: {
          color: getCSSVar("--color-text-tertiary") || "#9CA3AF",
          font: { size: 11 },
          callback: (v) => `${v} ${label}`,
        },
        border: { display: false },
      },
    },
  }

  return (
    <div className={`${styles.card} ${styles.chartCard}`}>
      <div className={styles.cardHeader}>
        <div>
          <div className={styles.cardTitle}>Evolución</div>
          <div className={styles.cardSubtitle}>
            {isPeso ? "Progreso de peso corporal" : "Porcentaje de grasa"}
          </div>
        </div>
        <span className={styles.cardBadge}>{badge}</span>
      </div>
      <div className={styles.chartTabs}>
        <button
          className={`${styles.chartTab} ${isPeso ? styles.chartTabActive : ""}`}
          onClick={() => setTab("peso")}
        >
          Peso
        </button>
        <button
          className={`${styles.chartTab} ${!isPeso ? styles.chartTabActive : ""}`}
          onClick={() => setTab("grasa")}
        >
          Grasa
        </button>
      </div>
      {hasData ? (
        <div className={styles.chartContainer}>
          <Line data={chartData} options={options} />
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p>No hay mediciones registradas</p>
        </div>
      )}
    </div>
  )
}
