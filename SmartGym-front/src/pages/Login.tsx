import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import { Navigate, Link } from "react-router-dom"
import { APP_NAME, APP_LOGO_URL } from "../config"
import { X } from "lucide-react"

import styles from "./Login.module.css"
import { Input, PasswordInput } from "../components/ui"

export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const [correo, setCorreo] = useState("")
  const [contrasena, setContrasena] = useState("")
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
    if (!contrasena) {
      errors.contrasena = "La contraseña es obligatoria"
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
      await login(correo, contrasena)
    } catch (err: unknown) {
      setError(
        (err as { response?: { data?: { mensaje?: string } } })?.response?.data?.mensaje ||
          "Credenciales inválidas"
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginCard}>
        <div className={styles.loginHeader}>
          <Link to="/" className={styles.closeBtn} aria-label="Volver al inicio"><X size={20} /></Link>
          <img src={APP_LOGO_URL} alt={APP_NAME} className={styles.loginLogo} />
          <h1 className={styles.loginBrand}>{APP_NAME}</h1>
          <p className={styles.loginTagline}>Inicia sesión para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.loginForm}>
          <Input
            label="Email"
            type="email"
            placeholder="correo@ejemplo.com"
            value={correo}
            onChange={(e) => { setCorreo(e.target.value); setFieldErrors((p) => ({ ...p, correo: "" })) }}
            feedback={fieldErrors.correo}
            feedbackType={fieldErrors.correo ? "error" : ""}
          />
          <PasswordInput
            label="Password"
            placeholder="••••••••"
            value={contrasena}
            onChange={(e) => { setContrasena(e.target.value); setFieldErrors((p) => ({ ...p, contrasena: "" })) }}
            feedback={fieldErrors.contrasena}
            feedbackType={fieldErrors.contrasena ? "error" : ""}
          />

          {error && <p className={styles.loginError}>{error}</p>}

          <button type="submit" className={styles.loginSubmit} disabled={loading}>
            {loading ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>
        </form>

        <p className={styles.loginDemo}>
          ¿No tienes cuenta?{" "}
          <Link to="/register" className={styles.loginDemoLink}>
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  )
}
