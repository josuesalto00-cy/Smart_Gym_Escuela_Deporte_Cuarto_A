import { useMemo } from "react"
import type { Reservation, ReservationFiltersData, TabType } from "../types/reservation"

function matchesSearch(reservation: Reservation, search: string): boolean {
  if (!search) return true
  const q = search.toLowerCase()
  return (
    reservation.profesional.nombre.toLowerCase().includes(q) ||
    reservation.tipo.toLowerCase().includes(q) ||
    reservation.fecha.includes(q)
  )
}

function matchesTipo(reservation: Reservation, tipo: ReservationFiltersData["tipo"]): boolean {
  if (tipo === "todos") return true
  return reservation.tipo === tipo
}

function matchesEstado(reservation: Reservation, estado: ReservationFiltersData["estado"]): boolean {
  if (estado === "todos") return true
  return reservation.estado === estado
}

function matchesFecha(reservation: Reservation, fecha: ReservationFiltersData["fecha"]): boolean {
  const today = new Date()
  const rDate = new Date(reservation.fecha + "T00:00:00")

  switch (fecha) {
    case "hoy":
      return rDate.toDateString() === today.toDateString()
    case "esta_semana": {
      const weekStart = new Date(today)
      weekStart.setDate(today.getDate() - today.getDay())
      weekStart.setHours(0, 0, 0, 0)
      const weekEnd = new Date(weekStart)
      weekEnd.setDate(weekStart.getDate() + 6)
      weekEnd.setHours(23, 59, 59, 999)
      return rDate >= weekStart && rDate <= weekEnd
    }
    case "este_mes":
      return rDate.getMonth() === today.getMonth() && rDate.getFullYear() === today.getFullYear()
    case "personalizado":
      return true
    default:
      return true
  }
}

function isHistorial(reservation: Reservation): boolean {
  if (reservation.estado === "finalizada" || reservation.estado === "cancelada") return true
  const now = new Date()
  const endDateTime = new Date(`${reservation.fecha}T${reservation.horaFin}`)
  return endDateTime < now
}

function isDeportiva(reservation: Reservation): boolean {
  return ["crossfit", "yoga", "spinning"].includes(reservation.tipo)
}

function isMedica(reservation: Reservation): boolean {
  return ["consulta", "nutricion", "fisioterapia"].includes(reservation.tipo)
}

interface UseReservationFiltersResult {
  filteredAll: Reservation[]
  filteredSports: Reservation[]
  filteredMedical: Reservation[]
  filteredHistory: Reservation[]
  highlightReservation: Reservation | null
  counts: Record<TabType, number>
}

export function useReservationFilters(
  reservations: Reservation[],
  filters: ReservationFiltersData,
  searchValue: string
): UseReservationFiltersResult {
  return useMemo(() => {
    const base = reservations.filter(
      (r) => matchesSearch(r, searchValue) && matchesTipo(r, filters.tipo) && matchesEstado(r, filters.estado) && matchesFecha(r, filters.fecha)
    )

    const highlightReservation = reservations
      .filter((r) => r.estado === "confirmada" || r.estado === "pendiente")
      .sort((a, b) => {
        const dateA = new Date(a.fecha + "T" + a.horaInicio)
        const dateB = new Date(b.fecha + "T" + b.horaInicio)
        return dateA.getTime() - dateB.getTime()
      })[0] ?? null

    const filteredSports = base.filter(isDeportiva)
    const filteredMedical = base.filter(isMedica)
    const filteredHistory = base.filter(isHistorial)

    const counts: Record<TabType, number> = {
      deportivas: filteredSports.length,
      medicas: filteredMedical.length,
      espacios: 0,
      historial: filteredHistory.length,
    }

    return { filteredAll: base, filteredSports, filteredMedical, filteredHistory, highlightReservation, counts }
  }, [reservations, filters, searchValue])
}
