import { Clock, MapPin, MessageSquare } from "lucide-react"
import Card from "../ui/Card"
import Avatar from "../ui/Avatar"
import Button from "../ui/Button"
import ReservationStatusBadge from "./ReservationStatusBadge"
import type { Reservation } from "../../types/reservation"
import styles from "./ReservationHighlight.module.css"

interface ReservationHighlightProps {
  reservation: Reservation
  onViewDetails: (id: string) => void
  onCancel: (id: string) => void
  onReschedule: (id: string) => void
}

export default function ReservationHighlight({ reservation, onViewDetails, onCancel, onReschedule }: ReservationHighlightProps) {
  return (
    <Card variant="highlighted" padding="lg" className={styles.highlight}>
      <div className={styles.layout}>
        <div className={styles.main}>
          <div className={styles.titleRow}>
            <Avatar name={reservation.profesional.nombre} size="md" />
            <div>
              <h3 className={styles.typeName}>{reservation.tipo.charAt(0).toUpperCase() + reservation.tipo.slice(1)}</h3>
              <span className={styles.professionalName}>{reservation.profesional.nombre}</span>
            </div>
          </div>

          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <Clock size={16} className={styles.infoIcon} />
              <div>
                <span className={styles.infoLabel}>Horario</span>
                <span className={styles.infoValue}>{reservation.horaInicio} - {reservation.horaFin}</span>
              </div>
            </div>
            <div className={styles.infoItem}>
              <MapPin size={16} className={styles.infoIcon} />
              <div>
                <span className={styles.infoLabel}>Fecha</span>
                <span className={styles.infoValue}>{reservation.fecha}</span>
              </div>
            </div>
          </div>

          {reservation.comentario && (
            <div className={styles.comment}>
              <MessageSquare size={14} />
              <span>{reservation.comentario}</span>
            </div>
          )}
        </div>

        <div className={styles.sidebar}>
          <ReservationStatusBadge status={reservation.estado} />
          <div className={styles.actions}>
            <Button variant="primary" size="sm" onClick={() => onViewDetails(reservation.id)}>Ver detalles</Button>
            <Button variant="secondary" size="sm" onClick={() => onReschedule(reservation.id)}>Reprogramar</Button>
            <Button variant="danger" size="sm" onClick={() => onCancel(reservation.id)}>Cancelar</Button>
          </div>
        </div>
      </div>
    </Card>
  )
}
