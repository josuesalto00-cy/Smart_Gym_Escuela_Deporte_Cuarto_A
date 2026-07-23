import { useId } from "react"
import styles from "./Switch.module.css"

interface SwitchProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

export default function Switch({ label, checked, onChange, disabled }: SwitchProps) {
  const id = useId()

  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor={id}>{label}</label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        className={`${styles.track} ${checked ? styles.on : ""}`}
        disabled={disabled}
        onClick={() => onChange(!checked)}
      >
        <span className={styles.thumb} />
      </button>
    </div>
  )
}
