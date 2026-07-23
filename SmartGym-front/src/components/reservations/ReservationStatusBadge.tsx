import Badge from "../ui/Badge"
import type { ReservationStatus } from "../../types/reservation"

interface ReservationStatusBadgeProps {
  status: ReservationStatus
}

const STATUS_MAP: Record<ReservationStatus, { variant: "success" | "warning" | "error" | "neutral"; label: string; dot: boolean }> = {
  pendiente: { variant: "warning", label: "Pendiente", dot: true },
  confirmada: { variant: "success", label: "Confirmada", dot: true },
  cancelada: { variant: "error", label: "Cancelada", dot: true },
  finalizada: { variant: "info", label: "Finalizada", dot: false },
}

export default function ReservationStatusBadge({ status }: ReservationStatusBadgeProps) {
  const config = STATUS_MAP[status]
  return <Badge variant={config.variant} dot={config.dot}>{config.label}</Badge>
}
