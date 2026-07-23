import { useState, useRef, useEffect, useCallback, useMemo, type ReactNode } from "react"
import { ChevronDown, Search, X, Check, SearchX } from "lucide-react"
import styles from "./SearchableSelect.module.css"

interface SearchableSelectOption {
  value: string
  label: string
  icon?: ReactNode
}

interface SearchableSelectProps {
  label: string
  value: string
  options: SearchableSelectOption[]
  onChange: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyMessage?: string
  disabled?: boolean
  searchable?: boolean
}

function highlightMatch(text: string, query: string) {
  if (!query) return text
  const idx = text.toLowerCase().indexOf(query.toLowerCase())
  if (idx === -1) return text
  return (
    <>
      {text.slice(0, idx)}
      <span className={styles.highlight}>{text.slice(idx, idx + query.length)}</span>
      {text.slice(idx + query.length)}
    </>
  )
}

export default function SearchableSelect({
  label,
  value,
  options,
  onChange,
  placeholder = "Seleccionar...",
  searchPlaceholder = "Buscar...",
  emptyMessage = "No se encontraron resultados",
  disabled = false,
  searchable = true,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(-1)

  const wrapperRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const optionsRef = useRef<HTMLDivElement>(null)

  const selected = useMemo(() => options.find((o) => o.value === value), [options, value])

  const filtered = useMemo(() => {
    if (!query) return options
    const q = query.toLowerCase()
    return options.filter((o) => o.label.toLowerCase().includes(q))
  }, [options, query])

  const openDropdown = useCallback(() => {
    if (disabled) return
    setOpen(true)
    setQuery("")
    setActiveIndex(-1)
  }, [disabled])

  const closeDropdown = useCallback(() => {
    setOpen(false)
    setQuery("")
    setActiveIndex(-1)
  }, [])

  const selectOption = useCallback(
    (val: string) => {
      onChange(val)
      closeDropdown()
    },
    [onChange, closeDropdown],
  )

  useEffect(() => {
    if (!open) return
    const handleClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        closeDropdown()
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [open, closeDropdown])

  useEffect(() => {
    if (open && searchable) {
      requestAnimationFrame(() => searchRef.current?.focus())
    }
  }, [open, searchable])

  useEffect(() => {
    setActiveIndex(-1)
  }, [query])

  useEffect(() => {
    if (activeIndex < 0 || !optionsRef.current) return
    const el = optionsRef.current.children[activeIndex] as HTMLElement
    if (el) el.scrollIntoView({ block: "nearest" })
  }, [activeIndex])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault()
        openDropdown()
      }
      return
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        setActiveIndex((i) => (i + 1) % filtered.length)
        break
      case "ArrowUp":
        e.preventDefault()
        setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length)
        break
      case "Enter":
        e.preventDefault()
        if (activeIndex >= 0 && filtered[activeIndex]) {
          selectOption(filtered[activeIndex].value)
        }
        break
      case "Escape":
        e.preventDefault()
        closeDropdown()
        break
    }
  }

  const triggerClasses = [
    styles.trigger,
    open ? styles.triggerOpen : "",
    disabled ? styles.triggerDisabled : "",
    !selected ? styles.triggerPlaceholder : "",
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <div className={styles.wrapper} ref={wrapperRef} onKeyDown={handleKeyDown}>
      <label className={styles.label}>{label}</label>

      <button
        type="button"
        className={triggerClasses}
        onClick={openDropdown}
        tabIndex={disabled ? -1 : 0}
      >
        <span className={styles.triggerContent}>
          {selected?.icon && <span className={styles.triggerOptionIcon}>{selected.icon}</span>}
          {selected ? (
            <span className={styles.triggerLabel}>{selected.label}</span>
          ) : (
            <span className={styles.triggerLabel}>{placeholder}</span>
          )}
        </span>
        <span className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}>
          <ChevronDown size={16} />
        </span>
      </button>

      {open && (
        <div className={styles.dropdown}>
          {searchable && (
            <div className={styles.searchContainer}>
              <span className={styles.searchIcon}>
                <Search size={14} />
              </span>
              <input
                ref={searchRef}
                type="text"
                className={styles.searchInput}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
              />
              {query && (
                <button className={styles.searchClear} onClick={() => setQuery("")} type="button">
                  <X size={12} />
                </button>
              )}
            </div>
          )}

          <div className={styles.optionsList} ref={optionsRef}>
            {(searchable ? filtered : options).length === 0 ? (
              <div className={styles.empty}>
                <SearchX size={28} className={styles.emptyIcon} />
                <span className={styles.emptyText}>{emptyMessage}</span>
              </div>
            ) : (
              (searchable ? filtered : options).map((opt, idx) => {
                const isSelected = opt.value === value
                const isActive = idx === activeIndex
                const optionClasses = [
                  styles.option,
                  isSelected ? styles.optionSelected : "",
                  isActive && !isSelected ? styles.optionSelected : "",
                ]
                  .filter(Boolean)
                  .join(" ")

                return (
                  <div
                    key={opt.value}
                    className={optionClasses}
                    onClick={() => selectOption(opt.value)}
                    role="option"
                    aria-selected={isSelected}
                  >
                    {opt.icon ? (
                      <span className={styles.optionIcon}>{opt.icon}</span>
                    ) : (
                      <span className={styles.optionEmpty} />
                    )}
                    <span className={styles.optionLabel}>{highlightMatch(opt.label, query)}</span>
                    <span className={`${styles.optionCheck} ${isSelected ? styles.optionCheck : ""}`}>
                      <Check size={15} />
                    </span>
                  </div>
                )
              })
            )}
          </div>
        </div>
      )}
    </div>
  )
}
