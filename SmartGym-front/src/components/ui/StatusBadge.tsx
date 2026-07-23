import Badge from "./Badge"

type BadgeVariant = "success" | "warning" | "error" | "info" | "neutral" | "primary"

const STATUS_MAP: Record<string, BadgeVariant> = {
  activo: "success",
  activa: "success",
  resuelto: "success",
  resuelta: "success",
  cerrado: "neutral",
  cerrada: "neutral",
  archivado: "neutral",
  archivada: "neutral",
  "en tratamiento": "warning",
  "en seguimiento": "warning",
  pendiente: "warning",
  cronico: "error",
  crónica: "error",
  "no apto": "error",
  "no apta": "error",
  abierto: "info",
  abierta: "info",
  suspendido: "error",
  suspendida: "error",
  revisada: "info",
  escalada: "error",
}

interface StatusBadgeProps {
  status: string
  size?: "sm" | "md"
}

function getVariant(status: string): BadgeVariant {
  return STATUS_MAP[status.toLowerCase()] || "neutral"
}

export default function StatusBadge({ status, size = "sm" }: StatusBadgeProps) {
  return (
    <Badge variant={getVariant(status)} size={size} dot>
      {status}
    </Badge>
  )
}
