import { useTheme } from "../contexts/ThemeContext"
import { Sun, Moon } from "lucide-react"
import styles from "./ThemeToggle.module.css"

export default function ThemeToggle() {
  const { theme, isOverridden, toggleTheme } = useTheme()
  const osTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"

  const getTitle = () => {
    if (!isOverridden) return "Fijar tema manualmente"
    const forcingOpposite = theme !== osTheme
    if (forcingOpposite) return `Cambiar a ${theme === "light" ? "oscuro" : "claro"}`
    return "Seguir al sistema"
  }

  return (
    <button
      onClick={toggleTheme}
      title={getTitle()}
      className={styles.themeToggle}
    >
      {theme === "light" ? <Moon size={16} className={styles.themeToggleIcon} /> : <Sun size={16} className={styles.themeToggleIcon} />}
      <span className={styles.themeToggleLabel}>
        {isOverridden ? (theme === "light" ? "Claro" : "Oscuro") : "Auto"}
      </span>
    </button>
  )
}