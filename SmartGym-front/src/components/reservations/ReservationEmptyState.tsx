import { CalendarX, Stethoscope, MapPin, Bookmark, Clock } from "lucide-react"
import EmptyState from "../ui/EmptyState"
import type { TabType } from "../../types/reservation"

interface ReservationEmptyStateProps {
  tab: TabType
  onCreateReservation: () => void
}

const TAB_CONFIG: Record<TabType, { icon: typeof CalendarX; title: string; description: string }> = {
  deportivas: { icon: CalendarX, title: "Sin reservas deportivas", description: "Aún no tienes reservas de clases deportivas. ¡Explora las disponibles!" },
  medicas: { icon: Stethoscope, title: "Sin consultas médicas", description: "No tienes consultas médicas programadas. Agenda tu primera cita." },
  espacios: { icon: MapPin, title: "Sin espacios disponibles", description: "No se encontraron espacios deportivos en este momento." },
  lugares: { icon: Bookmark, title: "Sin espacios reservados", description: "Aún no has reservado ningún espacio. ¡Explora los disponibles!" },
  historial: { icon: Clock, title: "Sin historial", description: "Aún no has realizado ninguna reserva. Tu historial aparecerá aquí." },
}

export default function ReservationEmptyState({ tab, onCreateReservation }: ReservationEmptyStateProps) {
  const config = TAB_CONFIG[tab]
  const Icon = config.icon
  return (
    <EmptyState
      icon={<Icon size={48} />}
      title={config.title}
      description={config.description}
      actionLabel={tab === "espacios" || tab === "lugares" ? undefined : "Crear reserva"}
      onAction={tab === "espacios" || tab === "lugares" ? undefined : onCreateReservation}
    />
  )
}
