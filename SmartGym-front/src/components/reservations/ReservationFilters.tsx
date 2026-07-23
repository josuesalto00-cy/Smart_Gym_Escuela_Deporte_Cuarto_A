import Select from "../ui/Select"
import type { ReservationFiltersData } from "../../types/reservation"
import styles from "./ReservationFilters.module.css"

interface ReservationFiltersProps {
  filters: ReservationFiltersData
  onFilterChange: (filters: ReservationFiltersData) => void
}

const TIPO_OPTIONS = [
  { value: "todos", label: "Todos" },
  { value: "consulta", label: "Consulta" },
  { value: "nutricion", label: "Nutrición" },
  { value: "fisioterapia", label: "Fisioterapia" },
  { value: "crossfit", label: "CrossFit" },
  { value: "yoga", label: "Yoga" },
  { value: "spinning", label: "Spinning" },
]

const ESTADO_OPTIONS = [
  { value: "todos", label: "Todos" },
  { value: "pendiente", label: "Pendiente" },
  { value: "confirmada", label: "Confirmada" },
  { value: "cancelada", label: "Cancelada" },
  { value: "finalizada", label: "Finalizada" },
]

const FECHA_OPTIONS = [
  { value: "hoy", label: "Hoy" },
  { value: "esta_semana", label: "Esta semana" },
  { value: "este_mes", label: "Este mes" },
  { value: "personalizado", label: "Personalizado" },
]

export default function ReservationFilters({ filters, onFilterChange }: ReservationFiltersProps) {
  return (
    <div className={styles.filters}>
      <Select
        label="Tipo"
        value={filters.tipo}
        options={TIPO_OPTIONS}
        onChange={(v) => onFilterChange({ ...filters, tipo: v as ReservationFiltersData["tipo"] })}
      />
      <Select
        label="Estado"
        value={filters.estado}
        options={ESTADO_OPTIONS}
        onChange={(v) => onFilterChange({ ...filters, estado: v as ReservationFiltersData["estado"] })}
      />
      <Select
        label="Fecha"
        value={filters.fecha}
        options={FECHA_OPTIONS}
        onChange={(v) => onFilterChange({ ...filters, fecha: v as ReservationFiltersData["fecha"] })}
      />
    </div>
  )
}
