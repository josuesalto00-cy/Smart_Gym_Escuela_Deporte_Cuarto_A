import { useState, useEffect } from "react"
import { ClipboardList, AlertTriangle, FolderOpen, Users } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { Tabs } from "../components/ui"
import {
  ClinicHistoryForm,
  ClinicAlertsForm,
  ClinicRecordForm,
  ClinicHistoryList,
  ClinicAlertsList,
  ClinicRecordList,
  ClinicPatientsList,
} from "../components/clinic"
import ProfileRequired from "../components/ProfileRequired"
import { useTopBar } from "../contexts/TopBarContext"
import { usePersona } from "../contexts/PersonaContext"
import { useAuth } from "../contexts/AuthContext"
import { useExpediente } from "../hooks/useExpediente"
import styles from "./Clinic.module.css"

const BASE_TABS = [
  { key: "historial", label: "Historial", icon: <ClipboardList size={16} /> },
  { key: "alertas", label: "Alertas", icon: <AlertTriangle size={16} /> },
  { key: "expediente", label: "Expediente", icon: <FolderOpen size={16} /> },
]

export default function Clinic() {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState("historial")
  const [refreshKey, setRefreshKey] = useState(0)
  const { setTitle } = useTopBar()
  const { persona } = usePersona()
  const { user } = useAuth()
  const { expediente, refetch: refetchExpediente } = useExpediente()

  const isMedico = user?.roles?.includes("MEDICO")

  const SECTION_TABS = isMedico
    ? [...BASE_TABS, { key: "pacientes", label: "Pacientes", icon: <Users size={16} /> }]
    : BASE_TABS

  const handleSaved = () => setRefreshKey((k) => k + 1)

  useEffect(() => {
    setTitle("Clínica", "Gestiona tus consultas médicas y seguimiento")
  }, [setTitle])

  if (!persona) {
    return <ProfileRequired onNavigate={() => navigate("/profile-setup")} />
  }

  return (
    <div className={styles.clinicPage}>
      <Tabs tabs={SECTION_TABS} activeTab={activeSection} onChange={setActiveSection} />

      <div className={styles.clinicContent}>
        {activeSection === "historial" && (
          <>
            <ClinicHistoryForm expediente={expediente} onSaved={handleSaved} />
            <ClinicHistoryList expediente={expediente} refreshKey={refreshKey} />
          </>
        )}
        {activeSection === "alertas" && (
          <>
            <ClinicAlertsForm expediente={expediente} onSaved={handleSaved} />
            <ClinicAlertsList expediente={expediente} refreshKey={refreshKey} />
          </>
        )}
        {activeSection === "expediente" && (
          <>
            <ClinicRecordForm expediente={expediente} onSaved={refetchExpediente} />
            <ClinicRecordList expediente={expediente} />
          </>
        )}
        {activeSection === "pacientes" && isMedico && (
          <ClinicPatientsList />
        )}
      </div>
    </div>
  )
}
