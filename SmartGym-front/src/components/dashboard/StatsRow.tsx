import { Weight, Activity, Dumbbell, Flame, HeartPulse as HeartIcon, Ruler, Gauge, Droplets } from "lucide-react"
import type { MedicionCorporal } from "../../types/progress"
import StatCard from "./StatCard"
import styles from "./dashboard.module.css"

interface StatsRowProps {
  latest?: MedicionCorporal | null
}

export default function StatsRow({ latest }: StatsRowProps) {
  const weight = latest?.traPeso
  const icm = latest?.traImc
  const height = latest?.traEstatura
  const muscle = latest?.traPorcentajeMusculo
  const fat = latest?.traPorcentajeGrasa
  const heart = latest?.traFrecuenciaCardiaca
  const systolic = latest?.traPresionSistolica
  const diastolic = latest?.traPresionDiastolica
  const oxygen = latest?.traSaturacionOxigeno

  return (
    <div className={styles.statsRow}>
      <StatCard
        label="Peso"
        value={weight ?? "—"}
        unit={weight !== undefined ? "kg" : undefined}
        trend={{ value: "Última medición", direction: "neutral" }}
        icon={Weight}
        iconColor="red"
        delay={1}
      />
      <StatCard
        label="ICM"
        value={icm ?? "—"}
        trend={{ value: "Última medición", direction: "neutral" }}
        icon={Activity}
        iconColor="green"
        delay={2}
      />
      <StatCard
        label="Estatura"
        value={height ?? "—"}
        unit={height !== undefined ? "m" : undefined}
        trend={{ value: "Última medición", direction: "neutral" }}
        icon={Ruler}
        iconColor="blue"
        delay={3}
      />
      <StatCard
        label="Grasa corporal"
        value={fat ?? "—"}
        unit={fat !== undefined ? "%" : undefined}
        trend={{ value: "Última medición", direction: "neutral" }}
        icon={Flame}
        iconColor="orange"
        delay={4}
      />
      <StatCard
        label="Masa muscular"
        value={muscle ?? "—"}
        unit={muscle !== undefined ? "%" : undefined}
        trend={{ value: "Última medición", direction: "neutral" }}
        icon={Dumbbell}
        iconColor="blue"
        delay={5}
      />
      <StatCard
        label="Pulso"
        value={heart ?? "—"}
        unit={heart !== undefined ? "bpm" : undefined}
        trend={{ value: "Última medición", direction: "neutral" }}
        icon={HeartIcon}
        iconColor="red"
        delay={6}
      />
      <StatCard
        label="Presión"
        value={systolic !== undefined && diastolic !== undefined ? `${systolic}/${diastolic}` : "—"}
        unit={systolic !== undefined ? "mmHg" : undefined}
        trend={{ value: "Última medición", direction: "neutral" }}
        icon={Gauge}
        iconColor="orange"
        delay={7}
      />
      <StatCard
        label="Saturación O₂"
        value={oxygen ?? "—"}
        unit={oxygen !== undefined ? "%" : undefined}
        trend={{ value: "Última medición", direction: "neutral" }}
        icon={Droplets}
        iconColor="green"
        delay={8}
      />
    </div>
  )
}
