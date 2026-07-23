import { useEffect, useRef } from "react"
import { Eye, Pencil, Copy, Trash2 } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { TrainingAction } from "../../../types/training"
import styles from "./TrainingActionMenu.module.css"

const ACTION_CONFIG: Record<TrainingAction, { label: string; icon: LucideIcon; danger?: boolean }> = {
  ver: { label: "Ver detalles", icon: Eye },
  editar: { label: "Editar", icon: Pencil },
  duplicar: { label: "Duplicar", icon: Copy },
  eliminar: { label: "Eliminar", icon: Trash2, danger: true },
}

const ALL_ACTIONS: TrainingAction[] = ["ver", "editar", "duplicar", "eliminar"]

interface TrainingActionMenuProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (action: TrainingAction) => void
  actions?: TrainingAction[]
}

export default function TrainingActionMenu({ isOpen, onClose, onSelect, actions = ALL_ACTIONS }: TrainingActionMenuProps) {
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
