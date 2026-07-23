import { NavLink } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { ClipboardList, Apple, CalendarCheck, TrendingUp, Calendar, Dumbbell, Stethoscope, Shield } from "lucide-react"
import styles from "./BottomNav.module.css"

const NAV_ITEMS = [
  { to: "/app", label: "Inicio", icon: ClipboardList, end: true },
  { to: "/app/nutrition", label: "Alimentación", icon: Apple },
  { to: "/app/attendance", label: "Asistencia", icon: CalendarCheck },
  { to: "/app/progress", label: "Mi progreso", icon: TrendingUp },
  { to: "/app/bookings", label: "Reservas", icon: Calendar },
  { to: "/app/training", label: "Entreno", icon: Dumbbell },
]

export default function BottomNav() {
  const { user } = useAuth()
  const isAdmin = user?.roles?.includes("ADMINISTRADOR")
  const isMedico = user?.roles?.includes("MEDICO")

  return (
    <nav className={styles.bottomNav}>
      {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `${styles.bottomNavLink} ${isActive ? styles.bottomNavLinkActive : ""}`
          }
        >
          <Icon size={20} className={styles.bottomNavIcon} />
          <span className={styles.bottomNavLabel}>{label}</span>
        </NavLink>
      ))}
      {isAdmin && (
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            `${styles.bottomNavLink} ${isActive ? styles.bottomNavLinkActive : ""}`
          }
        >
          <Shield size={20} className={styles.bottomNavIcon} />
          <span className={styles.bottomNavLabel}>Admin</span>
        </NavLink>
      )}
      {isMedico && (
        <NavLink
          to="/app/clinic"
          className={({ isActive }) =>
            `${styles.bottomNavLink} ${isActive ? styles.bottomNavLinkActive : ""}`
          }
        >
          <Stethoscope size={20} className={styles.bottomNavIcon} />
          <span className={styles.bottomNavLabel}>Medicina</span>
        </NavLink>
      )}
    </nav>
  )
}