import { useState, useEffect } from "react"
import { useTheme } from "../contexts/ThemeContext"
import { useAuth } from "../contexts/AuthContext"
import { useTopBar } from "../contexts/TopBarContext"
import { APP_NAME } from "../config"
import { authService } from "../services/authService"
import {
  Palette,
  Bell,
  Shield,
  Globe,
  User,
  ChevronRight,
  Trash2,
  Check,
} from "lucide-react"
import Card from "../components/ui/Card"
import Switch from "../components/ui/Switch"
import Select from "../components/ui/Select"
import Button from "../components/ui/Button"
import Modal from "../components/ui/Modal"
import Input from "../components/ui/Input"
import PasswordInput from "../components/ui/PasswordInput"
import styles from "./Settings.module.css"

const COLOR_PRESETS = [
  { name: "Rojo", hex: "#EF4444" },
  { name: "Azul", hex: "#3B82F6" },
  { name: "Verde", hex: "#22C55E" },
  { name: "Púrpura", hex: "#8B5CF6" },
  { name: "Naranja", hex: "#F97316" },
  { name: "Rosa", hex: "#EC4899" },
  { name: "Índigo", hex: "#6366F1" },
  { name: "Teal", hex: "#14B8A6" },
]

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result
    ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) }
    : null
}

function adjustBrightness(hex: string, percent: number): string {
  const rgb = hexToRgb(hex)
  if (!rgb) return hex
  const adjust = (v: number) => Math.min(255, Math.max(0, Math.round(v + (255 - v) * (percent / 100))))
  const r = adjust(rgb.r)
  const g = adjust(rgb.g)
  const b = adjust(rgb.b)
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`
}

const STORAGE_KEY = "smartgym_settings"

interface SettingsData {
  notifications: {
    email: boolean
    push: boolean
    classes: boolean
  }
  privacy: {
    profileVisible: boolean
    showEmail: boolean
    showActivity: boolean
  }
  language: string
}

const defaultSettings: SettingsData = {
  notifications: { email: true, push: false, classes: true },
  privacy: { profileVisible: true, showEmail: false, showActivity: true },
  language: "es",
}

function loadSettings(): SettingsData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) return { ...defaultSettings, ...JSON.parse(stored) }
  } catch {}
  return defaultSettings
}

export default function Settings() {
  const { theme, toggleTheme, isOverridden, customColors, updateColor, resetColors } = useTheme()
  const { user } = useAuth()
  const { setTitle } = useTopBar()
  const [settings, setSettings] = useState<SettingsData>(loadSettings)
  const [passwordModal, setPasswordModal] = useState(false)
  const [deleteModal, setDeleteModal] = useState(false)
  const [colorModal, setColorModal] = useState(false)
  const [customColor, setCustomColor] = useState(customColors["--color-primary"] || "#EF4444")
  const [password, setPassword] = useState("")
  const [passwordConfirm, setPasswordConfirm] = useState("")
  const [passwordError, setPasswordError] = useState("")
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null)

  useEffect(() => {
    setTitle("Ajustes", `Configura tu experiencia en ${APP_NAME}`)
  }, [setTitle])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  }, [settings])

  function updateNotification(key: keyof SettingsData["notifications"], value: boolean) {
    setSettings((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: value },
    }))
  }

  function updatePrivacy(key: keyof SettingsData["privacy"], value: boolean) {
    setSettings((prev) => ({
      ...prev,
      privacy: { ...prev.privacy, [key]: value },
    }))
  }

  async function handlePasswordChange() {
    setPasswordError("")
    if (!password) {
      setPasswordError("La contraseña es obligatoria")
      return
    }
    if (password.length < 6) {
      setPasswordError("Mínimo 6 caracteres")
      return
    }
    if (password !== passwordConfirm) {
      setPasswordError("Las contraseñas no coinciden")
      return
    }
    setSaving(true)
    try {
      await authService.updatePerfil({
        correo: user!.correo,
        nickName: user!.nickName,
        imagen: user!.imagen,
        contrasena: password,
      })
      setPasswordModal(false)
      setPassword("")
      setPasswordConfirm("")
      setFeedback({ type: "success", message: "Contraseña actualizada" })
      setTimeout(() => setFeedback(null), 3000)
    } catch (err: any) {
      setPasswordError(err.response?.data?.message || "Error al actualizar contraseña")
    } finally {
      setSaving(false)
    }
  }

  const themeOptions = [
    { value: "system", label: "Sistema" },
    { value: "light", label: "Claro" },
    { value: "dark", label: "Oscuro" },
  ]

  const languageOptions = [
    { value: "es", label: "Español" },
    { value: "en", label: "English" },
  ]

  function getThemeValue() {
    if (!isOverridden) return "system"
    return theme
  }

  function handleThemeChange(value: string) {
    if (value === "system") {
      if (isOverridden) toggleTheme()
    } else {
      const needsToggle = (value === "dark" && theme === "light") || (value === "light" && theme === "dark")
      if (needsToggle) toggleTheme()
      else if (!isOverridden) toggleTheme()
    }
  }

  function applyColor(hex: string) {
    setCustomColor(hex)
    updateColor("--color-primary", hex)
    updateColor("--color-primary-hover", adjustBrightness(hex, -15))
    updateColor("--color-primary-active", adjustBrightness(hex, -25))
    updateColor("--color-primary-soft", hexToRgb(hex) ? `rgba(${hexToRgb(hex)!.r}, ${hexToRgb(hex)!.g}, ${hexToRgb(hex)!.b}, 0.12)` : hex)
  }

  function resetAllColors() {
    resetColors()
    setCustomColor("#EF4444")
  }

  return (
    <div className={styles.settingsPage}>
      {feedback && (
        <div className={`${styles.feedback} ${styles[feedback.type]}`}>
          {feedback.message}
        </div>
      )}

      <div className={styles.settingsContent}>
        <Card padding="lg">
          <div className={styles.sectionHeader}>
            <div className={`${styles.sectionIcon} ${styles.sectionIconPalette}`}>
              <Palette size={18} />
            </div>
            <div>
              <h2 className={styles.sectionTitle}>Apariencia</h2>
              <p className={styles.sectionDescription}>Personaliza el aspecto de la aplicación</p>
            </div>
          </div>
          <div className={styles.sectionBody}>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Tema</span>
                <span className={styles.settingDescription}>
                  {getThemeValue() === "system" ? "Siguiendo configuración del sistema" : getThemeValue() === "dark" ? "Modo oscuro activado" : "Modo claro activado"}
                </span>
              </div>
              <Select
                label=""
                value={getThemeValue()}
                options={themeOptions}
                onChange={handleThemeChange}
              />
            </div>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Color principal</span>
                <span className={styles.settingDescription}>Personaliza el color de la aplicación</span>
              </div>
              <div className={styles.settingRight}>
                <div
                  className={styles.colorPreview}
                  style={{ background: customColors["--color-primary"] || "#EF4444" }}
                />
                <button className={styles.colorButton} onClick={() => setColorModal(true)}>
                  Cambiar
                </button>
              </div>
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div className={styles.sectionHeader}>
            <div className={`${styles.sectionIcon} ${styles.sectionIconBell}`}>
              <Bell size={18} />
            </div>
            <div>
              <h2 className={styles.sectionTitle}>Notificaciones</h2>
              <p className={styles.sectionDescription}>Controla cómo recibes las actualizaciones</p>
            </div>
          </div>
          <div className={styles.sectionBody}>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Notificaciones por correo</span>
                <span className={styles.settingDescription}>Recibe actualizaciones importantes en tu correo</span>
              </div>
              <Switch
                label=""
                checked={settings.notifications.email}
                onChange={(v) => updateNotification("email", v)}
              />
            </div>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Notificaciones push</span>
                <span className={styles.settingDescription}>Alertas en tu dispositivo móvil</span>
              </div>
              <Switch
                label=""
                checked={settings.notifications.push}
                onChange={(v) => updateNotification("push", v)}
              />
            </div>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Recordatorios de clases</span>
                <span className={styles.settingDescription}>Avísame 30 minutos antes de mis reservas</span>
              </div>
              <Switch
                label=""
                checked={settings.notifications.classes}
                onChange={(v) => updateNotification("classes", v)}
              />
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div className={styles.sectionHeader}>
            <div className={`${styles.sectionIcon} ${styles.sectionIconShield}`}>
              <Shield size={18} />
            </div>
            <div>
              <h2 className={styles.sectionTitle}>Privacidad</h2>
              <p className={styles.sectionDescription}>Controla quién puede ver tu información</p>
            </div>
          </div>
          <div className={styles.sectionBody}>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Perfil visible</span>
                <span className={styles.settingDescription}>Permite que otros miembros vean tu perfil</span>
              </div>
              <Switch
                label=""
                checked={settings.privacy.profileVisible}
                onChange={(v) => updatePrivacy("profileVisible", v)}
              />
            </div>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Mostrar correo</span>
                <span className={styles.settingDescription}>Visible para entrenadores y profesionales</span>
              </div>
              <Switch
                label=""
                checked={settings.privacy.showEmail}
                onChange={(v) => updatePrivacy("showEmail", v)}
              />
            </div>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Mostrar actividad</span>
                <span className={styles.settingDescription}>Comparte tu progreso con la comunidad</span>
              </div>
              <Switch
                label=""
                checked={settings.privacy.showActivity}
                onChange={(v) => updatePrivacy("showActivity", v)}
              />
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div className={styles.sectionHeader}>
            <div className={`${styles.sectionIcon} ${styles.sectionIconGlobe}`}>
              <Globe size={18} />
            </div>
            <div>
              <h2 className={styles.sectionTitle}>Idioma</h2>
              <p className={styles.sectionDescription}>Selecciona el idioma de la aplicación</p>
            </div>
          </div>
          <div className={styles.sectionBody}>
            <div className={styles.settingRow}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Idioma</span>
                <span className={styles.settingDescription}>
                  {settings.language === "es" ? "Español" : "English"}
                </span>
              </div>
              <Select
                label=""
                value={settings.language}
                options={languageOptions}
                onChange={(v) => setSettings((prev) => ({ ...prev, language: v }))}
              />
            </div>
          </div>
        </Card>

        <Card padding="lg">
          <div className={styles.sectionHeader}>
            <div className={`${styles.sectionIcon} ${styles.sectionIconUser}`}>
              <User size={18} />
            </div>
            <div>
              <h2 className={styles.sectionTitle}>Cuenta</h2>
              <p className={styles.sectionDescription}>Gestiona tu información personal</p>
            </div>
          </div>
          <div className={styles.sectionBody}>
            <button className={styles.settingRow} onClick={() => {}}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Correo electrónico</span>
                <span className={styles.settingDescription}>{user?.correo}</span>
              </div>
              <ChevronRight size={18} className={styles.settingArrow} />
            </button>
            <button className={styles.settingRow} onClick={() => setPasswordModal(true)}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Contraseña</span>
                <span className={styles.settingDescription}>Cambiar tu contraseña</span>
              </div>
              <ChevronRight size={18} className={styles.settingArrow} />
            </button>
            <button className={styles.settingRow} onClick={() => setDeleteModal(true)}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabelDanger}>Eliminar cuenta</span>
                <span className={styles.settingDescription}>Esta acción es irreversible</span>
              </div>
              <Trash2 size={18} className={styles.settingArrowDanger} />
            </button>
          </div>
        </Card>
      </div>

      <Modal
        isOpen={passwordModal}
        onClose={() => { setPasswordModal(false); setPassword(""); setPasswordConfirm(""); setPasswordError("") }}
        title="Cambiar contraseña"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setPasswordModal(false)}>Cancelar</Button>
            <Button variant="primary" loading={saving} onClick={handlePasswordChange}>Guardar</Button>
          </>
        }
      >
        <div className={styles.modalForm}>
          <PasswordInput
            label="Nueva contraseña"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setPasswordError("") }}
            feedback={passwordError}
            feedbackType={passwordError ? "error" : ""}
          />
          <PasswordInput
            label="Confirmar contraseña"
            placeholder="Repite la contraseña"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
          />
        </div>
      </Modal>

      <Modal
        isOpen={deleteModal}
        onClose={() => setDeleteModal(false)}
        title="Eliminar cuenta"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteModal(false)}>Cancelar</Button>
            <Button variant="danger" onClick={() => setDeleteModal(false)}>Eliminar</Button>
          </>
        }
      >
        <p className={styles.deleteWarning}>
          Esta acción eliminará permanentemente tu cuenta y todos tus datos. No se puede deshacer.
        </p>
      </Modal>

      <Modal
        isOpen={colorModal}
        onClose={() => setColorModal(false)}
        title="Personalizar colores"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={resetAllColors}>Restablecer</Button>
            <Button variant="primary" onClick={() => setColorModal(false)}>Listo</Button>
          </>
        }
      >
        <div className={styles.colorModal}>
          <p className={styles.colorModalLabel}>Color principal</p>
          <div className={styles.colorGrid}>
            {COLOR_PRESETS.map((preset) => {
              const isActive = customColor.toUpperCase() === preset.hex.toUpperCase()
              return (
                <button
                  key={preset.hex}
                  className={`${styles.colorPreset} ${isActive ? styles.colorPresetActive : ""}`}
                  style={{ background: preset.hex }}
                  title={preset.name}
                  onClick={() => applyColor(preset.hex)}
                >
                  {isActive && <Check size={18} className={styles.colorCheck} />}
                </button>
              )
            })}
          </div>
          <div className={styles.customColorRow}>
            <span className={styles.customColorLabel}>Personalizado</span>
            <div className={styles.customColorInputWrapper}>
              <input
                type="color"
                value={customColor}
                onChange={(e) => applyColor(e.target.value)}
                className={styles.customColorInput}
              />
              <span className={styles.customColorHex}>{customColor}</span>
            </div>
          </div>
          <div className={styles.colorPreviewLarge}>
            <div className={styles.colorPreviewBar} style={{ background: customColors["--color-primary"] || "#EF4444" }} />
            <div className={styles.colorPreviewBar} style={{ background: customColors["--color-primary-hover"] || "#DC2626" }} />
            <div className={styles.colorPreviewBar} style={{ background: customColors["--color-primary-active"] || "#B91C1C" }} />
            <div className={styles.colorPreviewBarSoft} style={{ background: customColors["--color-primary-soft"] || "#FEE2E2" }} />
          </div>
        </div>
      </Modal>
    </div>
  )
}