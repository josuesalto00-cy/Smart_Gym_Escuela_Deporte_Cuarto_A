import { MapPin, MessageSquare, Tag, History } from "lucide-react"
import Modal from "../ui/Modal"
import Avatar from "../ui/Avatar"
import Button from "../ui/Button"
import ReservationStatusBadge from "./ReservationStatusBadge"
import type { Reservation } from "../../types/reservation"
import styles from "./ReservationDetailsModal.module.css"

interface ReservationDetailsModalProps {
  isOpen: boolean
  reservation: Reservation | null
  onClose: () => void
  onCancel: (id: string) => void
  onEdit: (id: string) => void
}

export default function ReservationDetailsModal({ isOpen, reservation, onClose, onCancel, onEdit }: ReservationDetailsModalProps) {
  if (!reservation) return null

  const footer = (
    <div className={styles.footerActions}>
      <Button variant="ghost" onClick={onClose}>Cerrar</Button>
      <Button variant="danger" size="sm" onClick={() => { onCancel(reservation.id); onClose() }}>Cancelar</Button>
      <Button variant="primary" size="sm" onClick={() => { onEdit(reservation.id); onClose() }}>Editar</Button>
    </div>
  )

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Detalle de Reserva" size="lg" footer={footer}>
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>
          <Tag size={16} /> Información General
        </h4>
        <div className={styles.fieldGrid}>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>Tipo</span>
            <span className={styles.fieldValue}>{reservation.tipo.charAt(0).toUpperCase() + reservation.tipo.slice(1)}</span>
          </div>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>Estado</span>
            <ReservationStatusBadge status={reservation.estado} />
          </div>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>Fecha</span>
            <span className={styles.fieldValue}>{reservation.fecha}</span>
          </div>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>Horario</span>
            <span className={styles.fieldValue}>{reservation.horaInicio} - {reservation.horaFin}</span>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>
          <MapPin size={16} /> Participantes
        </h4>
        <div className={styles.participant}>
          <Avatar name={reservation.profesional.nombre} size="lg" />
          <div>
            <span className={styles.participantName}>{reservation.profesional.nombre}</span>
            {reservation.profesional.especialidad && (
              <span className={styles.participantRole}>{reservation.profesional.especialidad}</span>
            )}
          </div>
        </div>
      </div>

      {reservation.comentario && (
        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>
            <MessageSquare size={16} /> Comentario
          </h4>
          <div className={styles.commentBlock}>
            <span>{reservation.comentario}</span>
          </div>
        </div>
      )}

      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>
          <History size={16} /> Historial de Cambios
        </h4>
        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <span className={styles.timelineDot} />
            <span className={styles.timelineDate}>{reservation.fecha}</span>
            <span className={styles.timelineText}>Reserva creada</span>
          </div>
          {reservation.estado === "confirmada" && (
            <div className={styles.timelineItem}>
              <span className={styles.timelineDot} />
              <span className={styles.timelineDate}>{reservation.fecha}</span>
              <span className={styles.timelineText}>Estado cambiado a Confirmada</span>
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}
