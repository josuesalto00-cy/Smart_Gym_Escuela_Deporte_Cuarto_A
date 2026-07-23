import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import { usePersona } from "../contexts/PersonaContext"
import { authService } from "../services/authService"
import {
  User,
  Pencil,
  X,
  Check,
  Camera,
  CreditCard,
  Phone,
  MapPin,
  Calendar,
  Activity,
  Trophy,
  Target,
  TrendingUp,
} from "lucide-react"
import Button from "../components/ui/Button"
import Modal from "../components/ui/Modal"
import { ROLE_BADGE_VARIANT, ROLE_LABELS } from "../features/admin/types/admin.types"
import styles from "./Profile.module.css"

export default function Profile() {
  const { user, updateUser } = useAuth()
  const { persona } = usePersona()
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null)

  const [form, setForm] = useState({
    nickName: user?.nickName || "",
    correo: user?.correo || "",
    imagen: user?.imagen || "",
  })

  const [previewImage, setPreviewImage] = useState(user?.imagen || "")

  const stats = [
    { icon: Activity, label: "Días activo", value: 47, color: "var(--color-primary)" },
    { icon: Trophy, label: "Clases tomadas", value: 38, color: "var(--color-info)" },
    { icon: Target, label: "% Asistencia", value: "92%", color: "var(--color-success)" },
    { icon: TrendingUp, label: "Meta actual", value: "Perder peso", color: "var(--color-warning)" },
  ]

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (name === "imagen") {
      setPreviewImage(value)
    }
  }

  async function handleSave() {
    setSaving(true)
    setFeedback(null)

    try {
      const payload: { correo: string; nickName: string; imagen?: string } = {
        correo: form.correo,
        nickName: form.nickName,
      }

      if (form.imagen) {
        payload.imagen = form.imagen
      }

      const { data } = await authService.updatePerfil(payload)

      updateUser({
        correo: data.correo,
        nickName: data.nickName,
        imagen: data.imagen,
      })

      setFeedback({ type: "success", message: data.mensaje || "Perfil actualizado correctamente" })
      setEditModalOpen(false)
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { mensaje?: string } } })?.response?.data?.mensaje ||
        "Error al actualizar el perfil"
      setFeedback({ type: "error", message })
    } finally {
      setSaving(false)
    }
  }

  function handleOpenEdit() {
    setForm({
      nickName: user?.nickName || "",
      correo: user?.correo || "",
      imagen: user?.imagen || "",
    })
    setPreviewImage(user?.imagen || "")
    setFeedback(null)
    setEditModalOpen(true)
  }

  function handleCloseEdit() {
    setEditModalOpen(false)
  }

  const editFooter = (
    <>
      <Button variant="ghost" onClick={handleCloseEdit}>Cancelar</Button>
      <Button variant="primary" loading={saving} onClick={handleSave}>Guardar</Button>
    </>
  )

  return (
    <div className={styles.profilePage}>
      {feedback && (
        <div className={`${styles.feedback} ${styles[feedback.type]}`}>
          {feedback.type === "success" ? <Check size={16} /> : <X size={16} />}
          {feedback.message}
        </div>
      )}

      {/* ── Mobile Card ── */}
      <div className={styles.mobileCard}>
        <div className={styles.mobileImageContainer}>
          {previewImage ? (
            <img src={previewImage} alt={user?.nickName} className={styles.mobileImage} />
          ) : (
            <div className={styles.mobileImageFallback}>
              <User size={48} />
            </div>
          )}
        </div>

        <div className={styles.mobileIdentityRow}>
          <div className={styles.mobileIdentity}>
            <h1 className={styles.mobileName}>{user?.nickName || "Usuario"}</h1>
            <div className={styles.roleDots}>
              {(user?.roles || []).map((role) => (
                <span
                  key={role}
                  className={`${styles.roleDot} ${styles[`roleDot_${ROLE_BADGE_VARIANT[role]}`]}`}
                  title={ROLE_LABELS[role]}
                />
              ))}
            </div>
          </div>
          <button className={styles.mobileActionBtn} onClick={handleOpenEdit}>
            <Pencil size={18} />
          </button>
        </div>

        <p className={styles.mobileBio}>{user?.correo}</p>

        <div className={styles.mobileStatsRow}>
          <div className={styles.mobileCounters}>
            <div className={styles.mobileCounter}>
              <Activity size={18} />
              <span className={styles.mobileCounterValue}>47</span>
              <span className={styles.mobileCounterLabel}>activo</span>
            </div>
            <div className={styles.mobileCounter}>
              <Trophy size={18} />
              <span className={styles.mobileCounterValue}>38</span>
              <span className={styles.mobileCounterLabel}>clases</span>
            </div>
            <div className={styles.mobileCounter}>
              <Target size={18} />
              <span className={styles.mobileCounterValue}>92%</span>
              <span className={styles.mobileCounterLabel}>asistencia</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Desktop Banner ── */}
      <div className={styles.banner}>
        <div className={styles.bannerContent}>
          <div className={styles.bannerAvatar}>
            {previewImage ? (
              <img src={previewImage} alt={user?.nickName} className={styles.bannerAvatarImg} />
            ) : (
              <div className={styles.bannerAvatarFallback}>
                <User size={40} />
              </div>
            )}
          </div>
          <div className={styles.bannerInfo}>
            <div className={styles.bannerNameRow}>
              <h1 className={styles.bannerName}>{user?.nickName || "Usuario"}</h1>
              <div className={styles.roleDots}>
                {(user?.roles || []).map((role) => (
                  <span
                    key={role}
                    className={`${styles.roleDot} ${styles[`roleDot_${ROLE_BADGE_VARIANT[role]}`]}`}
                    title={ROLE_LABELS[role]}
                  />
                ))}
              </div>
            </div>
            <p className={styles.bannerEmail}>{user?.correo}</p>
          </div>
          <div className={styles.bannerActions}>
            <button className={styles.bannerEditBtn} onClick={handleOpenEdit}>
              <Pencil size={16} />
              Editar
            </button>
          </div>
        </div>
      </div>

      {/* ── Grid: Info + Stats ── */}
      <div className={styles.mainGrid}>
        <div className={styles.leftColumn}>
          <div className={`${styles.card} ${styles.fadeIn} ${styles.fadeInDelay1}`}>
            <h3 className={styles.cardTitle}>Información Personal</h3>
            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <CreditCard size={16} className={styles.infoIcon} />
                <div>
                  <span className={styles.infoLabel}>Cédula</span>
                  <span className={styles.infoValue}>{persona?.perCedula || "—"}</span>
                </div>
              </div>
              <div className={styles.infoItem}>
                <Phone size={16} className={styles.infoIcon} />
                <div>
                  <span className={styles.infoLabel}>Teléfono</span>
                  <span className={styles.infoValue}>{persona?.perTelefono || "—"}</span>
                </div>
              </div>
              <div className={styles.infoItem}>
                <MapPin size={16} className={styles.infoIcon} />
                <div>
                  <span className={styles.infoLabel}>Dirección</span>
                  <span className={styles.infoValue}>{persona?.perDireccion || "—"}</span>
                </div>
              </div>
              <div className={styles.infoItem}>
                <User size={16} className={styles.infoIcon} />
                <div>
                  <span className={styles.infoLabel}>Género</span>
                  <span className={styles.infoValue}>{persona?.perGenero || "—"}</span>
                </div>
              </div>
              <div className={styles.infoItem}>
                <Calendar size={16} className={styles.infoIcon} />
                <div>
                  <span className={styles.infoLabel}>Fecha de nacimiento</span>
                  <span className={styles.infoValue}>{persona?.perFechaNacimiento || "—"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.rightColumn} ${styles.hideOnMobile}`}>
          <div className={`${styles.card} ${styles.fadeIn} ${styles.fadeInDelay2}`}>
            <h3 className={styles.cardTitle}>Estadísticas</h3>
            <div className={styles.statsGrid}>
              {stats.map((s) => (
                <div key={s.label} className={styles.statCard}>
                  <div className={styles.iconWrapper} style={{ background: s.color + "18", color: s.color }}>
                    <s.icon size={20} />
                  </div>
                  <div className={styles.statText}>
                    <div className={styles.statValue}>{s.value}</div>
                    <div className={styles.statLabel}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Edit Modal ── */}
      <Modal isOpen={editModalOpen} onClose={handleCloseEdit} title="Editar perfil" size="md" footer={editFooter}>
        <div className={styles.modalPreview}>
          {previewImage ? (
            <img src={previewImage} alt="Preview" className={styles.modalPreviewImg} />
          ) : (
            <div className={styles.modalPreviewFallback}>
              <User size={24} />
            </div>
          )}
        </div>

        <div className={styles.modalField}>
          <label className={styles.modalLabel}>Nickname</label>
          <input
            name="nickName"
            value={form.nickName}
            onChange={handleChange}
            className={styles.modalInput}
            placeholder="Tu nickname"
          />
        </div>

        <div className={styles.modalField}>
          <label className={styles.modalLabel}>Correo</label>
          <input
            name="correo"
            value={form.correo}
            onChange={handleChange}
            className={styles.modalInput}
            placeholder="Tu correo"
            type="email"
          />
        </div>

        <div className={styles.modalField}>
          <label className={styles.modalLabel}>
            <Camera size={14} />
            URL de imagen
          </label>
          <input
            type="url"
            name="imagen"
            value={form.imagen}
            onChange={handleChange}
            className={styles.modalInput}
            placeholder="https://ejemplo.com/imagen.jpg"
          />
        </div>
      </Modal>
    </div>
  )
}