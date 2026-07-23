import { NavLink } from "react-router-dom"
import { LayoutDashboard, Users, FolderOpen, FileBarChart, PlusCircle, ArrowLeft } from "lucide-react"
import styles from "./AdminBottomNav.module.css"

const ADMIN_NAV_ITEMS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "Usuarios", icon: Users },
  { to: "/admin/content", label: "Contenido", icon: FolderOpen },
  { to: "/admin/add", label: "Agregar", icon: PlusCircle },
  { to: "/admin/reports", label: "Reportes", icon: FileBarChart },
  { to: "/app", label: "Volver", icon: ArrowLeft },
]

export default function AdminBottomNav() {
  return (
    <nav className={styles.bottomNav}>
      {ADMIN_NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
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
    </nav>
  )
}
