import { createContext, useContext, useState, useCallback, useEffect, useRef, type ReactNode } from "react"
import { useNavigate } from "react-router-dom"
import { authService } from "../services/authService"

interface AuthUser {
  id: number
  correo: string
  nickName: string
  imagen: string
  roles: string[]
}

interface AuthContextType {
  isAuthenticated: boolean
  user: AuthUser | null
  loading: boolean
  login: (correo: string, contrasena: string) => Promise<void>
  register: (correo: string, nickName: string, contrasena: string) => Promise<void>
  updateUser: (data: Partial<AuthUser>) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const navigateRef = useRef(navigate)
  navigateRef.current = navigate

  useEffect(() => {
    const token = localStorage.getItem("smartgym_token")
    if (!token) {
      setLoading(false)
      return
    }
    authService.validateToken()
      .then(({ data }) => {
        if (data.valido) {
          setUser({ id: data.id, correo: data.correo, nickName: data.nickName, imagen: data.imagen, roles: data.roles })
        } else {
          localStorage.removeItem("smartgym_token")
        }
      })
      .catch(() => {
        navigateRef.current("/login", { replace: true })
      })
      .finally(() => setLoading(false))
  }, [])

  const login = useCallback(async (correo: string, contrasena: string) => {
    const { data } = await authService.login(correo, contrasena)
    localStorage.setItem("smartgym_token", data.token)
    const { data: tokenData } = await authService.validateToken()
    setUser({ id: tokenData.id, correo: tokenData.correo, nickName: tokenData.nickName, imagen: tokenData.imagen, roles: tokenData.roles })
    navigate("/app", { replace: true })
  }, [navigate])

  const register = useCallback(async (correo: string, nickName: string, contrasena: string) => {
    await authService.register(correo, nickName, contrasena)
    navigate("/login", { replace: true })
  }, [navigate])

  const logout = useCallback(() => {
    localStorage.removeItem("smartgym_token")
    setUser(null)
    navigate("/login", { replace: true })
  }, [navigate])

  const updateUser = useCallback((data: Partial<AuthUser>) => {
    setUser((prev) => prev ? { ...prev, ...data } : null)
  }, [])

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, loading, login, register, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be inside AuthProvider")
  return ctx
}
