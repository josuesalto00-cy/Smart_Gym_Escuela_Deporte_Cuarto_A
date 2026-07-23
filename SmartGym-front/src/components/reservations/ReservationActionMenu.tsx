import { useEffect, useRef } from "react"
import { Eye, Pencil, XCircle, CalendarClock, Copy } from "lucide-react"
import type { ActionMenuOption } from "../../types/reservation"
import styles from "./ReservationActionMenu.module.css"

const ACTION_CONFIG: Record<ActionMenuOption, { label: string; icon: typeof Eye; danger?: boolean }> = {
  ver: { label: "Ver detalles", icon: Eye },
  editar: { label: "Editar", icon: Pencil },
  cancelar: { label: "Cancelar", icon: XCircle, danger: true },
  reprogramar: { label: "Reprogramar", icon: CalendarClock },
  duplicar: { label: "Duplicar", icon: Copy },
}

const ALL_ACTIONS: ActionMenuOption[] = ["ver", "editar", "cancelar", "reprogramar", "duplicar"]

interface ReservationActionMenuProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (action: ActionMenuOption) => void
  actions?: ActionMenuOption[]
}

export default function ReservationActionMenu({ isOpen, onClose, onSelect, actions = ALL_ACTIONS }: ReservationActionMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) onClose()
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div ref={menuRef} className={styles.menu}>
      {actions.map((action) => {
        const config = ACTION_CONFIG[action]
        const Icon = config.icon
        return (
          <button
            key={action}
            className={`${styles.option} ${config.danger ? styles.danger : ""}`}
            onClick={() => { onSelect(action); onClose() }}
          >
            <Icon size={14} />
            <span>{config.label}</span>
          </button>
        )
      })}
    </div>
  )
}
