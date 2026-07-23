import { NavLink, Link } from "react-router-dom"
import { useAuth } from "../../../contexts/AuthContext"
import ThemeToggle from "../../../components/ThemeToggle"
import { APP_LOGO_URL } from "../../../config"
import { LayoutDashboard, Users, FolderOpen, FileBarChart, PlusCircle, ArrowLeft, LogOut } from "lucide-react"
import styles from "./AdminSidebar.module.css"

const ADMIN_NAV_ITEMS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "Usuarios", icon: Users },
  { to: "/admin/content", label: "Contenido", icon: FolderOpen },
  { to: "/admin/add", label: "Agregar", icon: PlusCircle },
  { to: "/admin/reports", label: "Reportes", icon: FileBarChart },
]

export default function AdminSidebar() {
  const { logout } = useAuth()

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <img src={APP_LOGO_URL} alt="Admin" className={styles.sidebarLogoImg} />
        <span className={styles.sidebarTitle}>Admin</span>
      </div>

      <nav className={styles.sidebarNav}>
        <div className={styles.sidebarSection}>
          <span className={styles.sidebarSectionLabel}>Panel</span>
        </div>
        {ADMIN_NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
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

      <div className={styles.sidebarDivider} />

      <Link to="/app" className={styles.sidebarBackLink}>
        <ArrowLeft size={16} />
        Volver al gym
      </Link>

      <div className={styles.sidebarFooter}>
        <div className={styles.sidebarActions}>
          <ThemeToggle />
          <button onClick={logout} className={styles.sidebarLogoutBtn}>
            <LogOut size={14} />
            Salir
          </button>
        </div>
      </div>
    </aside>
  )
}
