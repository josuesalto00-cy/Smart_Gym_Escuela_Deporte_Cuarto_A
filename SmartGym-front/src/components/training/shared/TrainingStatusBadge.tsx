import Badge from "../../ui/Badge"
import type { TrainingPlanStatus } from "../../../types/training"

interface TrainingStatusBadgeProps {
  status: TrainingPlanStatus
  size?: "sm" | "md"
}

const STATUS_MAP: Record<TrainingPlanStatus, { variant: "success" | "warning" | "error" | "neutral" | "info"; label: string; dot: boolean }> = {
  activo: { variant: "success", label: "Activo", dot: true },
  suspendido: { variant: "warning", label: "Suspendido", dot: true },
  finalizado: { variant: "neutral", label: "Finalizado", dot: false },
  pendiente: { variant: "info", label: "Pendiente", dot: true },
}

export default function TrainingStatusBadge({ status, size = "md" }: TrainingStatusBadgeProps) {
  const config = STATUS_MAP[status]
  return <Badge variant={config.variant} size={size} dot={config.dot}>{config.label}</Badge>
}
