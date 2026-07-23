import { AlertTriangle, Heart, Shield } from "lucide-react"
import Badge from "../../ui/Badge"
import Button from "../../ui/Button"
import type { InjuryNotification } from "../../../types/training"
import styles from "./InjuryNotifications.module.css"

interface InjuryNotificationsProps {
  injuries: InjuryNotification[]
  onViewInjury: (id: string) => void
  onManageInjuries: () => void
  className?: string
}

const SEVERITY_CONFIG: Record<string, { variant: "success" | "warning" | "error"; label: string }> = {
  leve: { variant: "success", label: "Leve" },
  moderada: { variant: "warning", label: "Moderada" },
  grave: { variant: "error", label: "Grave" },
}

function InjuryNotificationCard({ injury, onView }: { injury: InjuryNotification; onView: (id: string) => void }) {
  const severity = SEVERITY_CONFIG[injury.severidad]

  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <div className={styles.cardLeft}>
          <AlertTriangle size={18} className={styles.warningIcon} />
          <span className={styles.userName}>{injury.usuarioNombre}</span>
        </div>
        <Badge variant={severity.variant} size="sm">{severity.label}</Badge>
      </div>
      <span className={styles.description}>{injury.descripcion}</span>
      <div className={styles.cardBottom}>
        <span className={styles.date}>{injury.fecha}</span>
        <Button variant="ghost" size="sm" onClick={() => onView(injury.id)}>Ver detalles</Button>
      </div>
    </div>
  )
}

export default function InjuryNotifications({ injuries, onViewInjury, onManageInjuries, className = "" }: InjuryNotificationsProps) {
  return (
    <div className={`${styles.panel} ${className}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Notificaciones de Lesiones</h3>
      </div>

      <div className={styles.list}>
        {injuries.length === 0 ? (
          <div className={styles.emptyState}>
            <Heart size={32} />
            <span className={styles.emptyText}>Sin notificaciones de lesiones</span>
            <span className={styles.emptySubtext}>Todo está bien por aquí</span>
          </div>
        ) : (
          injuries.map((injury) => (
            <InjuryNotificationCard
              key={injury.id}
              injury={injury}
              onView={onViewInjury}
            />
          ))
        )}
      </div>

      <Button variant="secondary" fullWidth icon={<Shield size={16} />} onClick={onManageInjuries}>
        Gestionar lesiones
      </Button>
    </div>
  )
}
