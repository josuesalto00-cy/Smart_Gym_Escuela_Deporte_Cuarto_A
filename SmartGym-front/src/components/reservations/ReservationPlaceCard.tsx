import { Users, Clock } from "lucide-react"
import Card from "../ui/Card"
import Badge from "../ui/Badge"
import Button from "../ui/Button"
import type { Place } from "../../types/reservation"
import styles from "./ReservationPlaceCard.module.css"

interface ReservationPlaceCardProps {
  place: Place
  onReserve: (placeId: string) => void
}

const STATUS_CONFIG: Record<Place["estado"], { variant: "success" | "error" | "warning"; label: string }> = {
  disponible: { variant: "success", label: "Disponible" },
  completo: { variant: "error", label: "Completo" },
  mantenimiento: { variant: "warning", label: "Mantenimiento" },
}

export default function ReservationPlaceCard({ place, onReserve }: ReservationPlaceCardProps) {
  const statusConfig = STATUS_CONFIG[place.estado]
  const isDisabled = place.estado !== "disponible"

  return (
    <Card className={styles.card}>
      <div className={styles.imageArea}>
        {place.imagenUrl ? (
          <img src={place.imagenUrl} alt={place.nombre} className={styles.image} />
        ) : (
          <div className={styles.placeholder}>
            <Users size={32} />
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.name}>{place.nombre}</h3>
          <Badge variant={statusConfig.variant} size="sm">{statusConfig.label}</Badge>
        </div>

        <p className={styles.description}>{place.descripcion}</p>

        <div className={styles.details}>
          <span className={styles.detail}>
            <Users size={14} /> Capacidad: {place.capacidad}
          </span>
          <span className={styles.detail}>
            <Users size={14} /> Cupos: {place.cuposDisponibles}
          </span>
          {place.horarios.length > 0 && (
            <span className={styles.detail}>
              <Clock size={14} /> {place.horarios[0].horaInicio} - {place.horarios[0].horaFin}
            </span>
          )}
        </div>

        <Button
          variant="primary"
          fullWidth
          disabled={isDisabled}
          onClick={() => onReserve(place.id)}
        >
          {place.estado === "completo" ? "Cupos agotados" : place.estado === "mantenimiento" ? "En mantenimiento" : "Reservar"}
        </Button>
      </div>
    </Card>
  )
}
