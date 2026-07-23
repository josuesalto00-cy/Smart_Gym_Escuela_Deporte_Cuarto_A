import { NavLink } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import ThemeToggle from "./ThemeToggle"
import { APP_NAME, APP_LOGO_URL } from "../config"
import { ClipboardList, Apple, CalendarCheck, TrendingUp, Calendar, Dumbbell, Stethoscope, Shield, LogOut } from "lucide-react"
import styles from "./Sidebar.module.css"

const NAV_ITEMS = [
  { to: "/app", label: "Inicio", icon: ClipboardList, end: true },
  { to: "/app/nutrition", label: "Alimentación", icon: Apple },
  { to: "/app/attendance", label: "Asistencia", icon: CalendarCheck },
  { to: "/app/progress", label: "Mi progreso", icon: TrendingUp },
  { to: "/app/bookings", label: "Reservas", icon: Calendar },
  { to: "/app/training", label: "Entrenamiento", icon: Dumbbell },
]

export default function Sidebar() {
  const { logout, user } = useAuth()
  const isAdmin = user?.roles?.includes("ADMINISTRADOR")
  const isMedico = user?.roles?.includes("MEDICO")

  return (
    <>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <img src={APP_LOGO_URL} alt={APP_NAME} className={styles.sidebarLogoImg} />
          <span className={styles.sidebarTitle}>{APP_NAME}</span>
        </div>
        
        <nav className={styles.sidebarNav}>
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `${styles.sidebarNavLink} ${isActive ? styles.sidebarNavLinkActive : ""}`
              }
            >
              <Icon size={18} className={styles.sidebarNavIcon} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          {isAdmin && (
            <NavLink to="/admin"
              className={({ isActive }) =>
                `${styles.sidebarNavLink} ${isActive ? styles.sidebarNavLinkActive : ""}`
              }
            >
              <Shield size={18} className={styles.sidebarNavIcon} />
              Administración
            </NavLink>
          )}
          {isMedico && (
            <NavLink to="/app/clinic"
              className={({ isActive }) =>
                `${styles.sidebarNavLink} ${isActive ? styles.sidebarNavLinkActive : ""}`
              }
            >
              <Stethoscope size={18} className={styles.sidebarNavIcon} />
              Medicina
            </NavLink>
          )}
          <div className={styles.sidebarActions}>
            <ThemeToggle />
            <button onClick={logout} className={styles.sidebarLogoutBtn}>
              <LogOut size={14} />
              Salir
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}