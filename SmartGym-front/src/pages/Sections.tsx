import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { UtensilsCrossed, Dumbbell, Calendar, Weight, Clock, User, Target, Activity, MapPin, Sparkles, ChevronRight } from "lucide-react"
import { useAuth } from "../contexts/AuthContext"
import { usePersona } from "../contexts/PersonaContext"
import { useTopBar } from "../contexts/TopBarContext"
import { useProgress } from "../hooks/useProgress"
import { nutricionService } from "../services/nutricionService"
import { entrenamientoService } from "../services/entrenamientoService"
import { reservaService } from "../services/reservaService"
import type { MealEntry } from "../features/alimentacion/alimentacion.types"
import type { PlanEntrenamiento } from "../types/training"
import type { ReservaProfesionalGetResponse } from "../types/reservation"
import styles from "./Sections.module.css"

function getGreeting(): string {
  const h = new Date().getHours()
  if (h >= 6 && h < 12) return "Buenos días"
  if (h >= 12 && h < 18) return "Buenas tardes"
  return "Buenas noches"
}

function getDayOfWeek(): string {
  const days = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"]
  return days[new Date().getDay()]
}

function formatDate(dateStr: string): string {
  if (!dateStr) return ""
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return ""
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "short" })
}

function formatTime(time: string): string {
  const [h, m] = time.split(":")
  const hour = parseInt(h)
  const suffix = hour >= 12 ? "PM" : "AM"
  const h12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
  return `${h12}:${m} ${suffix}`
}

function getCategoryEmoji(cat: string): string {
  switch (cat) {
    case "Desayuno": return "🌅"
    case "Almuerzo": return "☀️"
    case "Merienda": return "🌙"
    default: return "🍽️"
  }
}

export default function Sections() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { persona, cliente } = usePersona()
  const { setTitle } = useTopBar()
  const { latest } = useProgress()

  const [nextMeal, setNextMeal] = useState<MealEntry | null>(null)
  const [activePlan, setActivePlan] = useState<PlanEntrenamiento | null>(null)
  const [nextReservation, setNextReservation] = useState<ReservaProfesionalGetResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTitle("Inicio", null)
  }, [setTitle])

  useEffect(() => {
    if (!user || !persona) { setLoading(false); return }
    let cancelled = false

    async function fetchData() {
      setLoading(true)
      try {
        const dayOfWeek = getDayOfWeek()

        const [planesNut, planesEnt, reservasRes] = await Promise.all([
          nutricionService.getPlanesByPersona(String(persona!.perId)).catch(() => ({ data: [] })),
          entrenamientoService.getPlanes({ estado: "ACTIVO" }).catch(() => []),
          reservaService.getReservasProfesional(user!.id).catch(() => ({ data: [] })),
        ])

        if (cancelled) return

        const activeNutPlan = planesNut.data.find((p: { pla_estado: string }) => p.pla_estado === "activo")
        if (activeNutPlan) {
          try {
            const comidasRes = await nutricionService.getPlanComidas(activeNutPlan.pla_id)
            const dayMeals = comidasRes.data.filter((pc: { plan_com_dia_semana: string }) => pc.plan_com_dia_semana === dayOfWeek)
            for (const pc of dayMeals) {
              try {
                const comidaRes = await nutricionService.getComida(pc.com_id)
                const comida = comidaRes.data
                if (cancelled) return
                setNextMeal({
                  id: pc.plan_com_id,
                  category: (() => {
                    const h = parseInt(pc.plan_com_horario.split(":")[0])
                    if (h < 12) return "Desayuno" as const
                    if (h < 17) return "Almuerzo" as const
                    return "Merienda" as const
                  })(),
                  title: comida.com_nombre,
                  time: pc.plan_com_horario,
                  description: comida.com_descripcion,
                  portion: `${pc.plan_com_cantidad_por_porcion} ${pc.plan_com_unidad_medida}`,
                  image: "",
                  icon: "",
                  kcal: comida.com_calorias,
                  protein: comida.com_proteinas,
                  carbs: comida.com_carbohidratos,
                  fat: comida.com_grasas,
                  done: false,
                })
                break
              } catch { /* skip */ }
            }
          } catch { /* skip */ }
        }

        const userPlan = Array.isArray(planesEnt)
          ? planesEnt.find((p: PlanEntrenamiento) => p.perId === persona!.perId)
          : null
        setActivePlan(userPlan || null)

        const upcoming = reservasRes.data
          .filter((r: ReservaProfesionalGetResponse) => r.res_estado === "pendiente" || r.res_estado === "confirmada")
          .sort((a: ReservaProfesionalGetResponse, b: ReservaProfesionalGetResponse) =>
            new Date(a.fecha_reserva).getTime() - new Date(b.fecha_reserva).getTime()
          )
        setNextReservation(upcoming[0] || null)
      } catch { /* skip */ }
      if (!cancelled) setLoading(false)
    }

    fetchData()
    return () => { cancelled = true }
  }, [user, persona])

  if (!persona) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}><User size={28} /></div>
          <h3 className={styles.emptyTitle}>Completa tu perfil</h3>
          <p className={styles.emptyDesc}>Necesitamos tus datos para personalizar tu experiencia</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.dashboard}>
      <div className={`${styles.greeting} ${styles.fadeIn} ${styles.fadeIn1}`}>
        <h1 className={styles.greetingTitle}>{getGreeting()}</h1>
        <p className={styles.greetingName}>{user?.nickName}</p>
        {cliente?.perObjetivo && (
          <p className={styles.greetingSubtitle}>{cliente.perObjetivo}</p>
        )}
      </div>

      <div className={styles.row}>
        <div className={`${styles.card} ${styles.fadeIn} ${styles.fadeIn2}`}>
          <div className={styles.cardHeader}>
            <div className={styles.cardIcon} style={{ background: "rgba(34,197,94,0.12)", color: "#22C55E" }}>
              <UtensilsCrossed size={18} />
            </div>
            <div className={styles.cardMeta}>
              <p className={styles.cardLabel}>Próxima comida</p>
              {nextMeal ? (
                <h3 className={styles.cardTitle}>{getCategoryEmoji(nextMeal.category)} {nextMeal.title}</h3>
              ) : (
                <h3 className={styles.cardTitle}>Sin comidas hoy</h3>
              )}
            </div>
          </div>
          {nextMeal ? (
            <>
              <div className={styles.valueHighlight}>
                <span className={styles.valueMain}>{nextMeal.kcal}</span>
                <span className={styles.valueUnit}>kcal</span>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.cardDetail}>
                  <Clock size={14} /> {nextMeal.category} · {formatTime(nextMeal.time)}
                </span>
                <span className={styles.cardDetail}>
                  <Activity size={14} /> {nextMeal.portion}
                </span>
              </div>
            </>
          ) : (
            <div className={styles.emptyCard}>
              <p className={styles.emptyCardDesc}>No hay comidas programadas para hoy</p>
            </div>
          )}
        </div>

        <div className={`${styles.card} ${styles.fadeIn} ${styles.fadeIn3}`}>
          <div className={styles.cardHeader}>
            <div className={styles.cardIcon} style={{ background: "rgba(239,68,68,0.12)", color: "#EF4444" }}>
              <Dumbbell size={18} />
            </div>
            <div className={styles.cardMeta}>
              <p className={styles.cardLabel}>Plan activo</p>
              {activePlan ? (
                <h3 className={styles.cardTitle}>{activePlan.plaObjetivo}</h3>
              ) : (
                <h3 className={styles.cardTitle}>Sin plan activo</h3>
              )}
            </div>
          </div>
          {activePlan ? (
            <div className={styles.cardBody}>
              <span className={styles.cardDetail}>
                <Target size={14} /> {activePlan.plaNivel}
              </span>
              <span className={styles.cardDetail}>
                <Calendar size={14} /> {formatDate(activePlan.plaFechaInicio)} — {formatDate(activePlan.plaFechaFin)}
              </span>
              <span className={styles.cardDetail}>
                <Sparkles size={14} /> Origen: {activePlan.plaOrigen === "IA" ? "Generado por IA" : "Profesional"}
              </span>
            </div>
          ) : (
            <div className={styles.emptyCard}>
              <p className={styles.emptyCardDesc}>Crea o recibe un plan para comenzar</p>
            </div>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={`${styles.card} ${styles.fadeIn} ${styles.fadeIn4}`}>
          <div className={styles.cardHeader}>
            <div className={styles.cardIcon} style={{ background: "rgba(59,130,246,0.12)", color: "#3B82F6" }}>
              <Calendar size={18} />
            </div>
            <div className={styles.cardMeta}>
              <p className={styles.cardLabel}>Próxima reserva</p>
              {nextReservation ? (
                <h3 className={styles.cardTitle}>{nextReservation.res_tipo}</h3>
              ) : (
                <h3 className={styles.cardTitle}>Sin reservas</h3>
              )}
            </div>
          </div>
          {nextReservation ? (
            <div className={styles.cardBody}>
              <span className={styles.cardDetail}>
                <User size={14} /> {nextReservation.profesional_nombre || "Sin asignar"}
              </span>
              <span className={styles.cardDetail}>
                <MapPin size={14} /> {formatDate(nextReservation.fecha_reserva)} · {formatTime(nextReservation.res_hora_inicio)}
              </span>
            </div>
          ) : (
            <div className={styles.emptyCard}>
              <p className={styles.emptyCardDesc}>No tienes reservas próximas</p>
            </div>
          )}
        </div>

        <div className={`${styles.card} ${styles.fadeIn} ${styles.fadeIn5}`}>
          <div className={styles.cardHeader}>
            <div className={styles.cardIcon} style={{ background: "rgba(245,158,11,0.12)", color: "#F59E0B" }}>
              <Weight size={18} />
            </div>
            <div className={styles.cardMeta}>
              <p className={styles.cardLabel}>Peso / IMC</p>
              {latest ? (
                <h3 className={styles.cardTitle}>{latest.traPeso} kg</h3>
              ) : (
                <h3 className={styles.cardTitle}>Sin datos</h3>
              )}
            </div>
          </div>
          {latest ? (
            <>
              <div className={styles.valueHighlight}>
                <span className={styles.valueMain}>{latest.traImc}</span>
                <span className={styles.valueUnit}>IMC</span>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.cardDetail}>
                  <Calendar size={14} /> Última medición: {formatDate(latest.traFechaMedicion)}
                </span>
              </div>
            </>
          ) : (
            <div className={styles.emptyCard}>
              <p className={styles.emptyCardDesc}>Registra tu peso para ver tu progreso</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
