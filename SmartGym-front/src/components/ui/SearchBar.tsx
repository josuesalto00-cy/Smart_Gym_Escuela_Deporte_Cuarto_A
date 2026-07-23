import { useState, useEffect, useRef } from "react"
import { Search, X } from "lucide-react"
import styles from "./SearchBar.module.css"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  onClear?: () => void
  debounceMs?: number
}

export default function SearchBar({ value, onChange, placeholder = "Buscar...", onClear, debounceMs = 300 }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value)
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => { setLocalValue(value) }, [value])

  useEffect(() => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => onChange(localValue), debounceMs)
    return () => clearTimeout(timerRef.current)
  }, [localValue, onChange, debounceMs])

  const handleClear = () => {
    setLocalValue("")
    onChange("")
    onClear?.()
  }

  return (
    <div className={styles.wrapper}>
      <Search size={16} className={styles.icon} />
      <input
        type="text"
        className={styles.input}
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder={placeholder}
      />
      {localValue && (
        <button className={styles.clear} onClick={handleClear}>
          <X size={14} />
        </button>
      )}
    </div>
  )
}
