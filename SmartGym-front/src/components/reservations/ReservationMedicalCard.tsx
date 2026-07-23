import { useState } from "react"
import { Clock, MapPin, MessageSquare, MoreVertical, FileText } from "lucide-react"
import Card from "../ui/Card"
import Avatar from "../ui/Avatar"
import Button from "../ui/Button"
import Badge from "../ui/Badge"
import ReservationStatusBadge from "./ReservationStatusBadge"
import ReservationActionMenu from "./ReservationActionMenu"
import type { Reservation, ActionMenuOption } from "../../types/reservation"
import styles from "./ReservationMedicalCard.module.css"

const ESPECIALIDAD_VARIANT: Record<string, "success" | "warning" | "primary"> = {
  nutricion: "success",
  nutricionista: "success",
  fisioterapia: "error",
  consulta: "primary",
}

function resolveVariant(esp: string): "success" | "warning" | "primary" | "info" {
  return ESPECIALIDAD_VARIANT[esp.toLowerCase().trim()] ?? "info"
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function formatLabel(esp: string): string {
  const normalized = esp.toLowerCase().trim()
  if (normalized.includes("nutri")) return "Nutrición"
  if (normalized.includes("fisio")) return "Fisioterapia"
  return capitalize(normalized)
}

interface ReservationMedicalCardProps {
  reservation: Reservation
  especialidad: string
  duracion: number
  comentarioMedico?: string
  onView: (id: string) => void
  onReschedule: (id: string) => void
  onAction: (id: string, action: ActionMenuOption) => void
}

export default function ReservationMedicalCard({
  reservation,
  especialidad,
  duracion,
  comentarioMedico,
  onView,
  onReschedule,
  onAction,
}: ReservationMedicalCardProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <Card className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.titleGroup}>
          <Avatar name={reservation.profesional.nombre} size="sm" />
          <div>
            <h4 className={styles.title}>{reservation.profesional.nombre}</h4>
            <div className={styles.badges}>
              <Badge variant={resolveVariant(especialidad)} size="sm">{formatLabel(especialidad)}</Badge>
              <ReservationStatusBadge status={reservation.estado} />
            </div>
          </div>
        </div>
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

      <div className={styles.details}>
        <span className={styles.detail}>
          <Clock size={14} /> {reservation.horaInicio} - {reservation.horaFin}
        </span>
        <span className={styles.detail}>
          <Clock size={14} /> Duración: {duracion} min
        </span>
        <span className={styles.detail}>
          <MapPin size={14} /> {reservation.fecha}
        </span>
      </div>

      {comentarioMedico && (
        <div className={styles.medicalComment}>
          <FileText size={12} />
          <span>{comentarioMedico}</span>
        </div>
      )}

      {reservation.comentario && (
        <div className={styles.comment}>
          <MessageSquare size={12} />
          <span>{reservation.comentario}</span>
        </div>
      )}

      <div className={styles.bottomRow}>
        <span className={styles.date}>{reservation.fecha}</span>
        <div className={styles.bottomActions}>
          <Button variant="secondary" size="sm" onClick={() => onReschedule(reservation.id)}>Reprogramar</Button>
          <Button variant="ghost" size="sm" onClick={() => onView(reservation.id)}>Ver</Button>
        </div>
      </div>
    </Card>
  )
}
