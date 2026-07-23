import { useState, useEffect, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { Plus } from "lucide-react"
import type { Reservation, Place, PlaceStatus, LugarResponse, ReservaProfesionalGetResponse, ReservaLugarGetResponse, ReservationFiltersData, TabType, ActionMenuOption } from "../types/reservation"
import { reservaService } from "../services/reservaService"
import { useReservationFilters } from "../hooks/useReservationFilters"
import { usePersona } from "../contexts/PersonaContext"
import { useTopBar } from "../contexts/TopBarContext"
import { useAuth } from "../contexts/AuthContext"
import Button from "../components/ui/Button"
import ProfileRequired from "../components/ProfileRequired"
import ReservationStats from "../components/reservations/ReservationStats"
import ReservationSearch from "../components/reservations/ReservationSearch"
import ReservationFilters from "../components/reservations/ReservationFilters"
import ReservationTabs from "../components/reservations/ReservationTabs"
import ReservationHighlight from "../components/reservations/ReservationHighlight"
import ReservationCard from "../components/reservations/ReservationCard"
import ReservationMedicalCard from "../components/reservations/ReservationMedicalCard"
import ReservationPlaceCard from "../components/reservations/ReservationPlaceCard"
import ReservationPlaceReservationCard from "../components/reservations/ReservationPlaceReservationCard"
import ReservationHistory from "../components/reservations/ReservationHistory"
import ReservationEmptyState from "../components/reservations/ReservationEmptyState"
import ReservationDetailsModal from "../components/reservations/ReservationDetailsModal"
import ReservationCreateModal from "../components/reservations/ReservationCreateModal"
import PlaceReserveModal from "../components/reservations/PlaceReserveModal"
import styles from "./Bookings.module.css"

function mapLugarToPlace(l: LugarResponse): Place {
  let estado: PlaceStatus = "disponible"
  if (!l.lug_estado) estado = "mantenimiento"
  else if (l.lug_cupos_disponibles === 0) estado = "completo"

  return {
    id: String(l.lug_id),
    nombre: l.lug_nombre,
    descripcion: l.lug_descripcion,
    capacidad: l.lug_capacidad,
    estado,
    cuposDisponibles: l.lug_cupos_disponibles,
    imagenUrl: l.lug_imagen_url,
    horarios: l.lug_dia_disponibles
      ? [{ id: `h-${l.lug_id}`, profesionalId: "", dia: "lunes", horaInicio: l.lug_hora_inicio.slice(0, 5), horaFin: l.lug_hora_fin.slice(0, 5), duracion: 60, estado: "activo" }]
      : [],
  }
}

const tipoMap: Record<string, Reservation["tipo"]> = {
  CROSSFIT: "crossfit", CROSSFIT_ENTRENAMIENTO: "crossfit",
  YOGA: "yoga", YOGA_CLASE: "yoga",
  SPINNING: "spinning", SPINNING_CLASE: "spinning",
  CONSULTA: "consulta", CONSULTA_MEDICA: "consulta",
  NUTRICION: "nutricion", NUTRICIONISTA: "nutricion", NUTRICIÓN: "nutricion", NUTRICION_CONSULTA: "nutricion",
  FISIOTERAPIA: "fisioterapia", FISIOTERAPIA_CONSULTA: "fisioterapia",
}

const estadoMap: Record<string, Reservation["estado"]> = {
  PENDIENTE: "pendiente", CONFIRMADA: "confirmada", CANCELADA: "cancelada", FINALIZADA: "finalizada",
}

function resolveTipo(raw: string): Reservation["tipo"] {
  const key = raw.toUpperCase().trim()
  const exact = tipoMap[key]
  if (exact) return exact
  if (key.includes("NUTRI")) return "nutricion"
  if (key.includes("FISIO")) return "fisioterapia"
  if (key.includes("CROSS")) return "crossfit"
  if (key.includes("YOGA")) return "yoga"
  if (key.includes("SPIN")) return "spinning"
  return "consulta"
}

function mapApiToReservation(r: ReservaProfesionalGetResponse): Reservation {
  const tipo = resolveTipo(r.res_tipo ?? "")
  const estadoKey = (r.res_estado ?? "").toUpperCase().trim()
  let estado = estadoMap[estadoKey] ?? "pendiente"
  if (estado !== "cancelada") {
    const endDateTime = new Date(`${r.fecha_reserva.split("T")[0]}T${r.res_hora_fin.slice(0, 5)}`)
    if (endDateTime < new Date()) estado = "finalizada"
  }
  return {
    id: String(r.res_prof_id),
    profesional: { id: String(r.profesional_id), nombre: r.profesional_nombre ?? "Profesional", especialidad: tipo },
    usuario: String(r.usu_id),
    fecha: r.fecha_reserva.split("T")[0],
    horaInicio: r.res_hora_inicio.slice(0, 5),
    horaFin: r.res_hora_fin.slice(0, 5),
    tipo,
    estado,
    comentario: r.res_comentario ?? undefined,
  }
}

export default function Bookings() {
  const navigate = useNavigate()
  const { persona } = usePersona()
  const { user } = useAuth()
  const { setTitle } = useTopBar()
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [places, setPlaces] = useState<Place[]>([])
  const [placeReservations, setPlaceReservations] = useState<ReservaLugarGetResponse[]>([])
  const [activeTab, setActiveTab] = useState<TabType>("deportivas")
  const [filters, setFilters] = useState<ReservationFiltersData>({ tipo: "todos", estado: "todos", fecha: "este_mes" })
  const [searchValue, setSearchValue] = useState("")
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null)
  const [detailsModalOpen, setDetailsModalOpen] = useState(false)
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null)
  const [reserveModalOpen, setReserveModalOpen] = useState(false)

  useEffect(() => {
    setTitle("Reservas", "Gestiona tus reservas de clases, consultas y espacios")
  }, [setTitle])

  useEffect(() => {
    reservaService.getLugares()
      .then((res) => {
        setPlaces(res.data.map(mapLugarToPlace))
      })
      .catch((err) => {
        console.error("Error fetching lugares:", err)
      })
  }, [])

  useEffect(() => {
    reservaService.getReservasLugar()
      .then((res) => {
        setPlaceReservations(res.data)
      })
      .catch((err) => {
        console.error("Error fetching reservas de lugares:", err)
      })
  }, [])

  useEffect(() => {
    if (!user) return
    reservaService.getReservasProfesional(user.id)
      .then((res) => {
        const mapped = res.data.map(mapApiToReservation)
        setReservations(mapped)
        console.log("Todas las reservas de la API:", res.data)
        res.data.forEach((r) => console.log(`[res_tipo] raw="${r.res_tipo}" → mapped="${resolveTipo(r.res_tipo)}"`))
      })
      .catch((err) => {
        console.error("Error fetching reservas:", err)
      })
  }, [user])

  const dynamicStats = useMemo(() => {
    const today = new Date()
    const todayStr = today.toISOString().split("T")[0]
    const total = reservations.length
    const hoy = reservations.filter((r) => r.fecha === todayStr).length
    const disponibles = places.filter((p) => p.estado === "disponible").length
    return {
      total,
      totalLabel: "Este mes",
      totalTooltip: "Reservas totales del mes actual",
      hoy,
      hoyLabel: today.toLocaleDateString("es-EC", { weekday: "long", day: "numeric", month: "long" }),
      cuposDisponibles: disponibles,
      cuposLabel: "Espacios deportivos",
      asistencia: total > 0 ? Math.round(((reservations.filter((r) => r.estado === "finalizada" || r.estado === "confirmada").length) / total) * 100) : 0,
      asistenciaLabel: "Últimos 30 días",
    }
  }, [reservations, places])

  const { filteredSports, filteredMedical, filteredHistory, highlightReservation, counts } = useReservationFilters(reservations, filters, searchValue)
  const finalCounts = { ...counts, espacios: places.filter((p) => p.estado === "disponible").length, lugares: placeReservations.length }

  const handleViewDetails = (id: string) => {
    const r = reservations.find((res) => res.id === id)
    if (r) { setSelectedReservation(r); setDetailsModalOpen(true) }
  }

  const handleAction = (_id: string, action: ActionMenuOption) => {
    if (action === "ver") {
      const r = reservations.find((res) => res.id === _id)
      if (r) { setSelectedReservation(r); setDetailsModalOpen(true) }
    }
  }

  const handleCreate = (reservation: Reservation) => {
    setReservations((prev) => [reservation, ...prev])
  }

  const handleReserved = () => {
    reservaService.getLugares()
      .then((res) => setPlaces(res.data.map(mapLugarToPlace)))
      .catch((err) => console.error("Error refreshing lugares:", err))
    reservaService.getReservasLugar()
      .then((res) => setPlaceReservations(res.data))
      .catch((err) => console.error("Error refreshing reservas de lugares:", err))
  }

  if (!persona) {
    return <ProfileRequired onNavigate={() => navigate("/profile-setup")} />
  }

  return (
    <div className={styles.bookingsPage}>
      <div className={styles.bookingsActions}>
        <Button variant="primary" icon={<Plus size={16} />} onClick={() => setCreateModalOpen(true)}>
          Nueva reserva
        </Button>
      </div>

      <ReservationStats stats={dynamicStats} />

      <div className={styles.bookingsToolbar}>
        <div className={styles.searchWrapper}>
          <ReservationSearch value={searchValue} onChange={setSearchValue} />
        </div>
        <ReservationFilters filters={filters} onFilterChange={setFilters} />
      </div>

      <ReservationTabs activeTab={activeTab} onChange={setActiveTab} counts={finalCounts} />

      {activeTab !== "espacios" && activeTab !== "lugares" && highlightReservation && (
        <ReservationHighlight
          reservation={highlightReservation}
          onViewDetails={handleViewDetails}
          onCancel={(id) => { handleViewDetails(id) }}
          onReschedule={(id) => { handleViewDetails(id) }}
        />
      )}

      <div className={styles.bookingsContent}>
        {activeTab === "deportivas" && (
          filteredSports.length > 0 ? (
            <div className={styles.bookingsGrid}>
              {filteredSports.map((r) => (
                <ReservationCard key={r.id} reservation={r} onView={handleViewDetails} onAction={handleAction} />
              ))}
            </div>
          ) : <ReservationEmptyState tab="deportivas" onCreateReservation={() => setCreateModalOpen(true)} />
        )}

        {activeTab === "medicas" && (
          filteredMedical.length > 0 ? (
            <div className={styles.bookingsGrid}>
              {filteredMedical.map((r) => (
                <ReservationMedicalCard
                  key={r.id}
                  reservation={r}
                  especialidad={r.profesional.especialidad ?? "Consulta"}
                  duracion={45}
                  onView={handleViewDetails}
                  onReschedule={handleViewDetails}
                  onAction={handleAction}
                />
              ))}
            </div>
          ) : <ReservationEmptyState tab="medicas" onCreateReservation={() => setCreateModalOpen(true)} />
        )}

        {activeTab === "espacios" && (
          places.length > 0 ? (
            <div className={styles.bookingsGrid}>
              {places.map((p) => (
                <ReservationPlaceCard key={p.id} place={p} onReserve={(placeId) => {
                  const place = places.find((pl) => pl.id === placeId)
                  if (place) { setSelectedPlace(place); setReserveModalOpen(true) }
                }} />
              ))}
            </div>
          ) : <ReservationEmptyState tab="espacios" onCreateReservation={() => {}} />
        )}

        {activeTab === "lugares" && (
          placeReservations.length > 0 ? (
            <div className={styles.bookingsGrid}>
              {placeReservations.map((r) => {
                const place = places.find((p) => p.id === String(r.lug_id))
                return (
                  <ReservationPlaceReservationCard
                    key={r.res_lug_id}
                    reservation={r}
                    placeName={place?.nombre}
                  />
                )
              })}
            </div>
          ) : <ReservationEmptyState tab="lugares" onCreateReservation={() => setReserveModalOpen(true)} />
        )}

        {activeTab === "historial" && (
          filteredHistory.length > 0 ? (
            <ReservationHistory
              reservations={filteredHistory}
              onView={handleViewDetails}
              onRepeat={() => {}}
              onDelete={() => {}}
            />
          ) : <ReservationEmptyState tab="historial" onCreateReservation={() => setCreateModalOpen(true)} />
        )}
      </div>

      <ReservationDetailsModal
        isOpen={detailsModalOpen}
        reservation={selectedReservation}
        onClose={() => setDetailsModalOpen(false)}
        onCancel={(id) => { console.log("cancel", id); setDetailsModalOpen(false) }}
        onEdit={(id) => { console.log("edit", id); setDetailsModalOpen(false) }}
      />

      <ReservationCreateModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreate={handleCreate}
      />

      <PlaceReserveModal
        isOpen={reserveModalOpen}
        onClose={() => setReserveModalOpen(false)}
        place={selectedPlace}
        onReserved={handleReserved}
      />
    </div>
  )
}
