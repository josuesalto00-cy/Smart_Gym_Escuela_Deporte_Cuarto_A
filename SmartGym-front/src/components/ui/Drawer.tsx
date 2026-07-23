import { useEffect, type ReactNode } from "react"
import { X } from "lucide-react"
import styles from "./Drawer.module.css"

interface DrawerProps {
  isOpen: boolean
  onClose: () => void
  title: string
  side?: "left" | "right"
  width?: string
  children: ReactNode
}

export default function Drawer({ isOpen, onClose, title, side = "right", width = "480px", children }: DrawerProps) {
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    document.addEventListener("keydown", handleKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKey)
      document.body.style.overflow = ""
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className={styles.overlay} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className={`${styles.drawer} ${styles[side]}`} style={{ width }}>
        <div className={styles.header}>
          <h2 className={styles.title}>{title}</h2>
          <button onClick={onClose} className={styles.close}>
            <X size={18} />
          </button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  )
}
