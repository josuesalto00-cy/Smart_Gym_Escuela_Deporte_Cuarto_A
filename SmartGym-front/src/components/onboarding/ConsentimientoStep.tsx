import { useState, useEffect } from "react"
import { Switch, FormSection } from "../ui"
import { personaService, type ConsentimientoResponse } from "../../services/personaService"
import styles from "./OnboardingSteps.module.css"

interface ConsentimientoStepProps {
  onComplete: (conId: number) => void
  onBack: () => void
  hidden?: boolean
}

export default function ConsentimientoStep({ onComplete, onBack, hidden }: ConsentimientoStepProps) {
  const [consentimiento, setConsentimiento] = useState<ConsentimientoResponse | null>(null)
  const [aceptado, setAceptado] = useState(false)
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState(false)

  useEffect(() => {
    personaService.getConsentimiento()
      .then(({ data }) => setConsentimiento(data))
      .catch(() => setFetchError(true))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className={`${styles.stepContent} ${hidden ? styles.hidden : ""}`}>
      <FormSection title="Consentimiento de tratamiento de datos" description="Revisa y acepta el tratamiento de tus datos personales">
        {loading ? (
          <p className={styles.loadingText}>Cargando consentimiento...</p>
        ) : consentimiento ? (
          <>
            <div className={styles.consentText}>
              <p className={styles.consentVersion}>Versión: {consentimiento.conVersionDocumento}</p>
              <p>{consentimiento.conDetalles}</p>
            </div>
            <Switch
              label="Acepto el tratamiento de mis datos personales"
              checked={aceptado}
              onChange={setAceptado}
            />
          </>
        ) : (
          <p className={styles.errorText}>
            {fetchError
              ? "No se pudo cargar el consentimiento. Verificá tu conexión e intentá de nuevo."
              : "No hay consentimiento disponible."}
          </p>
        )}
      </FormSection>

      <div className={styles.actions}>
        <button type="button" className={styles.backBtn} onClick={onBack}>
          Anterior
        </button>
        <button
          type="button"
          className={styles.nextBtn}
          disabled={!aceptado || loading}
          onClick={() => consentimiento && onComplete(consentimiento.conId)}
        >
          Completar registro
        </button>
      </div>
    </div>
  )
}
