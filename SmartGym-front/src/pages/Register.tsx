import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import { Navigate, Link } from "react-router-dom"
import { APP_NAME, APP_LOGO_URL } from "../config"
import { X } from "lucide-react"

import styles from "./Register.module.css"
import { Input, PasswordInput } from "../components/ui"

export default function Register() {
  const { register, isAuthenticated } = useAuth()
  const [correo, setCorreo] = useState("")
  const [nickName, setNickName] = useState("")
  const [contrasena, setContrasena] = useState("")
  const [confirmar, setConfirmar] = useState("")
  const [error, setError] = useState("")
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({})
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) return <Navigate to="/app" replace />

  function validateFields(): boolean {
    const errors: { [key: string]: string } = {}
    if (!correo.trim()) {
      errors.correo = "El correo es obligatorio"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      errors.correo = "Ingresa un correo válido"
    }
    if (!nickName.trim()) {
      errors.nickName = "El nombre es obligatorio"
    }
    if (!contrasena) {
      errors.contrasena = "La contraseña es obligatoria"
    } else if (contrasena.length < 8) {
      errors.contrasena = "Mínimo 8 caracteres"
    }
    if (!confirmar) {
      errors.confirmar = "Confirma tu contraseña"
    } else if (contrasena !== confirmar) {
      errors.confirmar = "Las contraseñas no coinciden"
    }
    setFieldErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!validateFields()) return

    setLoading(true)
    try {
      await register(correo, nickName, contrasena)
    } catch (err: unknown) {
      const msg =
        (err as { response?: { status?: number; data?: { mensaje?: string } } })?.response?.status === 409
          ? "El correo ya está registrado"
          : (err as { response?: { data?: { mensaje?: string } } })?.response?.data?.mensaje || "Error al registrarse"
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.registerPage}>
      <div className={styles.registerCard}>
        <div className={styles.registerHeader}>
          <Link to="/" className={styles.closeBtn} aria-label="Volver al inicio"><X size={20} /></Link>
          <img src={APP_LOGO_URL} alt={APP_NAME} className={styles.registerLogo} />
          <h1 className={styles.registerBrand}>{APP_NAME}</h1>
          <p className={styles.registerTagline}>Crea tu cuenta para comenzar</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.registerForm}>
          <Input
            label="Email"
            type="email"
            placeholder="correo@ejemplo.com"
            value={correo}
            onChange={(e) => { setCorreo(e.target.value); setFieldErrors((p) => ({ ...p, correo: "" })) }}
            feedback={fieldErrors.correo}
            feedbackType={fieldErrors.correo ? "error" : ""}
          />
          <Input
            label="NickName"
            type="text"
            placeholder="usuario1"
            value={nickName}
            onChange={(e) => { setNickName(e.target.value); setFieldErrors((p) => ({ ...p, nickName: "" })) }}
            feedback={fieldErrors.nickName}
            feedbackType={fieldErrors.nickName ? "error" : ""}
          />
          <PasswordInput
            label="Contraseña"
            placeholder="••••••••"
            value={contrasena}
            onChange={(e) => { setContrasena(e.target.value); setFieldErrors((p) => ({ ...p, contrasena: "" })) }}
            feedback={fieldErrors.contrasena}
            feedbackType={fieldErrors.contrasena ? "error" : ""}
          />
          <PasswordInput
            label="Confirmar contraseña"
            placeholder="••••••••"
            value={confirmar}
            onChange={(e) => { setConfirmar(e.target.value); setFieldErrors((p) => ({ ...p, confirmar: "" })) }}
            feedback={fieldErrors.confirmar}
            feedbackType={fieldErrors.confirmar ? "error" : ""}
          />

          {error && <p className={styles.registerError}>{error}</p>}

          <button type="submit" className={styles.registerSubmit} disabled={loading}>
            {loading ? "Creando cuenta..." : "Crear cuenta"}
          </button>
        </form>

        <p className={styles.registerLogin}>
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className={styles.registerLoginLink}>
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  )
}
