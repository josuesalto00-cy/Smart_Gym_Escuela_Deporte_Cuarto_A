import { useState, useEffect } from "react"
import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { usePersona } from "../contexts/PersonaContext"
import LoadingPage from "./LoadingPage"

export default function ProtectedRoute() {
  const { isAuthenticated, user, loading } = useAuth()
  const { checkPersona, loading: personaLoading } = usePersona()
  const [phase, setPhase] = useState<"loading" | "flash" | "ready" | "redirect">("loading")

  useEffect(() => {
    if (loading) {
      setPhase("loading")
      return
    }

    if (isAuthenticated) {
      if (user) checkPersona(user.id)
      setPhase("flash")
      const t = setTimeout(() => setPhase("ready"), 700)
      return () => clearTimeout(t)
    }

    setPhase("flash")
    const t = setTimeout(() => setPhase("redirect"), 800)
    return () => clearTimeout(t)
  }, [loading, isAuthenticated, user, checkPersona])

  if (phase === "loading" || phase === "flash") {
    return (
      <LoadingPage
        status={
          loading ? "validating" : isAuthenticated ? "valid" : "invalid"
        }
      />
    )
  }

  if (phase === "redirect") {
    return <Navigate to="/login" replace />
  }

  if (personaLoading) {
    return <LoadingPage status="validating" />
  }

  return <Outlet />
}
