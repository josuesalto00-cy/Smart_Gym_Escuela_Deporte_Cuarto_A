import { useState } from "react"
import { Clock, MapPin, MessageSquare, MoreVertical } from "lucide-react"
import Card from "../ui/Card"
import Avatar from "../ui/Avatar"
import Button from "../ui/Button"
import ReservationStatusBadge from "./ReservationStatusBadge"
import ReservationActionMenu from "./ReservationActionMenu"
import type { Reservation, ActionMenuOption } from "../../types/reservation"
import styles from "./ReservationCard.module.css"

interface ReservationCardProps {
  reservation: Reservation
  onView: (id: string) => void
  onAction: (id: string, action: ActionMenuOption) => void
}

export default function ReservationCard({ reservation, onView, onAction }: ReservationCardProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <Card className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.titleGroup}>
          <Avatar name={reservation.profesional.nombre} size="sm" />
          <div>
            <h4 className={styles.title}>{reservation.tipo.charAt(0).toUpperCase() + reservation.tipo.slice(1)}</h4>
            <span className={styles.professional}>{reservation.profesional.nombre}</span>
          </div>
        </div>
        <div className={styles.actions}>
          <ReservationStatusBadge status={reservation.estado} />
          <div className={styles.menuWrapper}>
            <button className={styles.menuBtn} onClick={() => setMenuOpen(!menuOpen)}>
              <MoreVertical size={16} />
            </button>
            <ReservationActionMenu
              isOpen={menuOpen}
              onClose={() => setMenuOpen(false)}
              onSelect={(action) => onAction(reservation.id, action)}
            />
          </div>
        </div>
      </div>

      <div className={styles.details}>
        <span className={styles.detail}>
          <Clock size={14} /> {reservation.horaInicio} - {reservation.horaFin}
        </span>
        <span className={styles.detail}>
          <MapPin size={14} /> {reservation.fecha}
        </span>
      </div>

      {reservation.comentario && (
        <div className={styles.comment}>
          <MessageSquare size={12} />
          <span>{reservation.comentario}</span>
        </div>
      )}

      <div className={styles.bottomRow}>
        <span className={styles.date}>{reservation.fecha}</span>
        <Button variant="ghost" size="sm" onClick={() => onView(reservation.id)}>Ver</Button>
      </div>
    </Card>
  )
}
