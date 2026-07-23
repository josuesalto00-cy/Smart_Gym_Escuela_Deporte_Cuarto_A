import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { User, LogOut, Settings, ChevronDown } from "lucide-react"
import styles from "./UserAvatar.module.css"

export default function UserAvatar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [open])

  function getInitials(name: string): string {
    const parts = name.trim().split(/\s+/)
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    return name.slice(0, 2).toUpperCase()
  }

  const displayName = user?.nickName || user?.correo || "U"

  const avatar = user?.imagen ? (
    <img src={user.imagen} alt={displayName} className={styles.avatarImg} />
  ) : (
    <span className={styles.avatarFallback}>{getInitials(displayName)}</span>
  )

  return (
    <div className={styles.wrapper} ref={ref}>
      <button
        className={`${styles.trigger} ${open ? styles.triggerOpen : ""}`}
        onClick={() => setOpen(!open)}
      >
        <div className={styles.triggerAvatar}>{avatar}</div>
        {open && (
          <>
            <div className={styles.triggerInfo}>
              <span className={styles.triggerName}>{user?.nickName}</span>
              <span className={styles.triggerEmail}>{user?.correo}</span>
            </div>
            <ChevronDown size={16} className={styles.triggerChevron} />
          </>
        )}
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.dropdownDivider} />
          <button
            className={styles.dropdownItem}
            onClick={() => { setOpen(false); navigate("/profile") }}
          >
            <User size={16} />
            Mi perfil
          </button>
          <button
            className={styles.dropdownItem}
            onClick={() => { setOpen(false); navigate("/settings") }}
          >
            <Settings size={16} />
            Ajustes
          </button>
          <button
            className={styles.dropdownItem}
            onClick={() => { setOpen(false); logout() }}
          >
            <LogOut size={16} />
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  )
}