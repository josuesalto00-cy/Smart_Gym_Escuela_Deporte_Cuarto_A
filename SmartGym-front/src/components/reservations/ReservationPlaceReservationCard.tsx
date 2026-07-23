import { MapPin, Users, Calendar } from "lucide-react"
import Card from "../ui/Card"
import Badge from "../ui/Badge"
import type { ReservaLugarGetResponse } from "../../types/reservation"
import styles from "./ReservationCard.module.css"

interface ReservationPlaceReservationCardProps {
  reservation: ReservaLugarGetResponse
  placeName?: string
}

const STATUS_CONFIG: Record<string, { variant: "success" | "warning" | "error" | "neutral"; label: string }> = {
  PENDIENTE: { variant: "warning", label: "Pendiente" },
  CONFIRMADA: { variant: "success", label: "Confirmada" },
  CANCELADA: { variant: "error", label: "Cancelada" },
  FINALIZADA: { variant: "neutral", label: "Finalizada" },
}

export default function ReservationPlaceReservationCard({ reservation, placeName }: ReservationPlaceReservationCardProps) {
  const statusConfig = STATUS_CONFIG[reservation.res_lug_estado] ?? STATUS_CONFIG.PENDIENTE
  const fecha = reservation.res_lug_fecha_creacion.split("T")[0]

  return (
    <Card className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.titleGroup}>
          <div className={styles.iconPlaceholder}>
            <MapPin size={20} />
          </div>
          <div>
            <h4 className={styles.title}>{placeName ?? `Espacio #${reservation.lug_id}`}</h4>
            <span className={styles.professional}>Reserva de espacio</span>
          </div>
        </div>
        <div className={styles.actions}>
          <Badge variant={statusConfig.variant} dot>{statusConfig.label}</Badge>
        </div>
      </div>

      <div className={styles.details}>
        <span className={styles.detail}>
          <Users size={14} /> Cupos: {reservation.res_lug_cantidad}
        </span>
        <span className={styles.detail}>
          <Calendar size={14} /> {fecha}
        </span>
      </div>
    </Card>
  )
}
