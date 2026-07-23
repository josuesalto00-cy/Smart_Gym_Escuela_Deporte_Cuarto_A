import { useState, useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { X } from "lucide-react"
import { Card, FormTabs } from "../components/ui"
import { useAuth } from "../contexts/AuthContext"
import { usePersona } from "../contexts/PersonaContext"
import PersonaStep, { type PersonaFormData } from "../components/onboarding/PersonaStep"
import ClienteStep, { type ClienteFormData } from "../components/onboarding/ClienteStep"
import ConsentimientoStep from "../components/onboarding/ConsentimientoStep"
import styles from "./ProfileSetup.module.css"

const TABS = [
  { key: "persona", label: "Datos Personales" },
  { key: "cliente", label: "Perfil Físico" },
  { key: "consentimiento", label: "Consentimiento" },
]

export default function ProfileSetup() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { persona, cliente, saveAll } = usePersona()

  const initialStep = useMemo(() => {
    if (persona && cliente) return 2
    if (persona) return 1
    return 0
  }, [persona, cliente])

  const initialPersonaData = useMemo<PersonaFormData | null>(() => {
    if (!persona) return null
    return {
      perCedula: persona.perCedula,
      perNombres: persona.perNombres,
      perApellidos: persona.perApellidos,
      perFechaNacimiento: persona.perFechaNacimiento,
      perGenero: persona.perGenero,
      perTelefono: persona.perTelefono,
      perDireccion: persona.perDireccion,
    }
  }, [persona])

  const initialClienteData = useMemo<ClienteFormData | null>(() => {
    if (!cliente) return null
    return {
      perPeso: String(cliente.perPeso || ""),
      perAltura: String(cliente.perAltura || ""),
      perEnfermedades: cliente.perEnfermedades || "",
      perLesiones: cliente.perLesiones || "",
      perObjetivo: cliente.perObjetivo || "",
      perFreDeportiva: cliente.perFreDeportiva || "",
      perHabitos: cliente.perHabitos || "",
    }
  }, [cliente])

  const [step, setStep] = useState(initialStep)
  const [personaData, setPersonaData] = useState<PersonaFormData | null>(initialPersonaData)
  const [clienteData, setClienteData] = useState<ClienteFormData | null>(initialClienteData)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  const handlePersonaNext = (data: PersonaFormData) => {
    setPersonaData(data)
    setStep(1)
    setError("")
  }

  const handleClienteNext = (data: ClienteFormData) => {
    setClienteData(data)
    setStep(2)
    setError("")
  }

  const handleConsentComplete = async (conId: number) => {
    if (!personaData || !user) return
    setSaving(true)
    setError("")
    try {
      await saveAll(
        { ...personaData, usuId: user.id },
        {
          perPeso: Number(clienteData?.perPeso) || 0,
          perAltura: Number(clienteData?.perAltura) || 0,
          perEnfermedades: clienteData?.perEnfermedades || "",
          perLesiones: clienteData?.perLesiones || "",
          perObjetivo: clienteData?.perObjetivo || "",
          perFreDeportiva: clienteData?.perFreDeportiva || "",
          perHabitos: clienteData?.perHabitos || "",
        },
        { perId: 0, conId }
      )
      navigate("/app", { replace: true })
    } catch (err) {
      console.error("Error saving profile:", err)
      setError("Ocurrió un error al guardar tu perfil. Intentá de nuevo.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className={styles.page}>
      <button className={styles.exitBtn} onClick={() => navigate("/app")}>
        <X size={20} />
      </button>

      <div className={styles.header}>
        <h1 className={styles.title}>Completar perfil</h1>
        <p className={styles.subtitle}>Necesitamos tus datos para personalizar tu experiencia</p>
      </div>

      <Card padding="lg" className={styles.card}>
        <FormTabs tabs={TABS} activeTab={TABS[step].key} onChange={() => {}} />

        <PersonaStep onNext={handlePersonaNext} initialData={personaData} hidden={step !== 0} />
        <ClienteStep
          onNext={handleClienteNext}
          onBack={() => setStep(0)}
          initialData={clienteData}
          hidden={step !== 1}
        />
        <ConsentimientoStep
          onComplete={handleConsentComplete}
          onBack={() => setStep(1)}
          hidden={step !== 2}
        />

        {saving && <p className={styles.saving}>Guardando...</p>}
        {error && <p className={styles.error}>{error}</p>}
      </Card>
    </div>
  )
}
