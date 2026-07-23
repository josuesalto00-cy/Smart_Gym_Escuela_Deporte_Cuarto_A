import { Eye, Repeat, Trash2 } from "lucide-react"
import Table from "../ui/Table"
import Button from "../ui/Button"
import Avatar from "../ui/Avatar"
import ReservationStatusBadge from "./ReservationStatusBadge"
import type { Reservation } from "../../types/reservation"
import styles from "./ReservationHistory.module.css"

interface ReservationHistoryProps {
  reservations: Reservation[]
  onView: (id: string) => void
  onRepeat: (id: string) => void
  onDelete: (id: string) => void
}

const COLUMNS = [
  { key: "fecha", label: "Fecha" },
  { key: "tipo", label: "Tipo" },
  { key: "profesional", label: "Profesional" },
  { key: "estado", label: "Estado", align: "center" as const },
  { key: "acciones", label: "Acciones", align: "center" as const },
]

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00")
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })
}

export default function ReservationHistory({ reservations, onView, onRepeat, onDelete }: ReservationHistoryProps) {
  return (
    <Table columns={COLUMNS}>
      {reservations.map((r) => (
        <tr key={r.id}>
          <td className={styles.td}>{formatDate(r.fecha)}</td>
          <td className={styles.td}>{r.tipo.charAt(0).toUpperCase() + r.tipo.slice(1)}</td>
          <td className={styles.td}>
            <div className={styles.professional}>
              <Avatar name={r.profesional.nombre} size="xs" />
              <span>{r.profesional.nombre}</span>
            </div>
          </td>
          <td className={`${styles.td} ${styles.tdCenter}`}>
            <ReservationStatusBadge status={r.estado} />
          </td>
          <td className={`${styles.td} ${styles.tdCenter}`}>
            <div className={styles.actions}>
              <Button variant="ghost" size="sm" icon={<Eye size={14} />} onClick={() => onView(r.id)}>Ver</Button>
              <Button variant="ghost" size="sm" icon={<Repeat size={14} />} onClick={() => onRepeat(r.id)}>Repetir</Button>
              <Button variant="ghost" size="sm" icon={<Trash2 size={14} />} onClick={() => onDelete(r.id)}>Eliminar</Button>
            </div>
          </td>
        </tr>
      ))}
    </Table>
  )
}
