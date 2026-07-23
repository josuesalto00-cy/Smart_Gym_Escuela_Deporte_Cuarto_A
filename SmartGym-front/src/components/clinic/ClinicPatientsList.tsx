import { useState, useEffect, useMemo } from "react"
import { Users, Eye, FileText } from "lucide-react"
import { Card, SearchBar, Table, Drawer, EmptyState, Badge } from "../ui"
import { adminService } from "../../services/adminService"
import { clinicaService } from "../../services/clinicaService"
import { personaService } from "../../services/personaService"
import { ROLE_LABELS, ROLE_BADGE_VARIANT } from "../../features/admin/types/admin.types"
import type { AdminUser } from "../../features/admin/types/admin.types"
import type { Expediente } from "../../types/progress"
import styles from "./clinicList.module.css"

const TABLE_COLUMNS = [
  { key: "nombre", label: "Paciente" },
  { key: "correo", label: "Correo" },
  { key: "roles", label: "Rol" },
  { key: "estado", label: "Estado", width: "120px" },
  { key: "acciones", label: "Acciones", align: "center" as const, width: "80px" },
]

export default function ClinicPatientsList() {
  const [patients, setPatients] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [selectedPatient, setSelectedPatient] = useState<AdminUser | null>(null)
  const [expediente, setExpediente] = useState<Expediente | null>(null)
  const [loadingExpediente, setLoadingExpediente] = useState(false)

  useEffect(() => {
    setLoading(true)
    adminService.getUsuarios()
      .then((res) => setPatients(res.data))
      .catch(() => setPatients([]))
      .finally(() => setLoading(false))
  }, [])

  const filteredPatients = useMemo(() => {
    if (!search) return patients
    const q = search.toLowerCase()
    return patients.filter(
      (p) =>
        p.nickName.toLowerCase().includes(q) ||
        p.correo.toLowerCase().includes(q)
    )
  }, [patients, search])

  const handleViewExpediente = async (patient: AdminUser) => {
    setSelectedPatient(patient)
    setLoadingExpediente(true)
    try {
      const personaRes = await personaService.getPersonaByUsuarioId(patient.id)
      const perId = personaRes.data?.perId
      if (perId) {
        const expRes = await clinicaService.getExpedienteByPersona(perId)
        setExpediente(expRes.data)
      } else {
        setExpediente(null)
      }
    } catch {
      setExpediente(null)
    } finally {
      setLoadingExpediente(false)
    }
  }

  return (
    <div className={styles.section}>
      <div className={styles.divider} />

      <Card padding="lg">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Pacientes</h2>
          <p className={styles.sectionDescription}>Consulta la información de los pacientes registrados.</p>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.toolbarSearch}>
            <SearchBar value={search} onChange={setSearch} placeholder="Buscar por nombre o correo..." />
          </div>
          <span className={styles.count}>{filteredPatients.length} pacientes</span>
        </div>

        <div className={styles.tableWrapper}>
          {loading ? (
            <EmptyState icon={<Users size={40} />} title="Cargando..." description="" />
          ) : filteredPatients.length === 0 ? (
            <EmptyState
              icon={<Users size={40} />}
              title="Sin pacientes"
              description="No se encontraron pacientes."
            />
          ) : (
            <Table columns={TABLE_COLUMNS}>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td className="td">{patient.nickName}</td>
                  <td className="td">{patient.correo}</td>
                  <td className="td">
                    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                      {patient.roles.map((role) => (
                        <Badge key={role} variant={ROLE_BADGE_VARIANT[role] || "neutral"} size="sm">
                          {ROLE_LABELS[role] || role}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="td">
                    <Badge variant={patient.estado === "activo" ? "success" : "neutral"} size="sm" dot>
                      {patient.estado === "activo" ? "Activo" : "Inactivo"}
                    </Badge>
                  </td>
                  <td className="td" style={{ textAlign: "center" }}>
                    <div className={styles.tableActions}>
                      <button
                        className={`${styles.actionBtn} ${styles.view}`}
                        title="Ver expediente"
                        onClick={() => handleViewExpediente(patient)}
                      >
                        <Eye size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </Table>
          )}
        </div>
      </Card>

      <Drawer isOpen={!!selectedPatient} onClose={() => { setSelectedPatient(null); setExpediente(null) }} title={`Expediente - ${selectedPatient?.nickName || ""}`}>
        {selectedPatient && (
          <>
            <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Información del Paciente</span>}>
              <div className={styles.drawerGrid}>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Nombre</span>
                  <span className={styles.drawerValue}>{selectedPatient.nickName}</span>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Correo</span>
                  <span className={styles.drawerValue}>{selectedPatient.correo}</span>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Estado</span>
                  <Badge variant={selectedPatient.estado === "activo" ? "success" : "neutral"} size="sm" dot>
                    {selectedPatient.estado === "activo" ? "Activo" : "Inactivo"}
                  </Badge>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Registro</span>
                  <span className={styles.drawerValue}>{selectedPatient.fechaRegistro}</span>
                </div>
              </div>
            </Card>

            <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Expediente Clínico</span>}>
              {loadingExpediente ? (
                <p className={styles.drawerValue}>Cargando expediente...</p>
              ) : expediente ? (
                <div className={styles.drawerGrid}>
                  <div className={styles.drawerGridItem}>
                    <span className={styles.drawerLabel}>Apto para entrenar</span>
                    <span className={expediente.expAptoEntrenar ? styles.booleanTrue : styles.booleanFalse}>
                      {expediente.expAptoEntrenar ? "Sí" : "No"}
                    </span>
                  </div>
                  <div className={styles.drawerGridItem}>
                    <span className={styles.drawerLabel}>Próxima revisión</span>
                    <span className={styles.drawerValue}>{expediente.expProximaRevision || "Sin definir"}</span>
                  </div>
                  <div className={styles.drawerGridItem} style={{ gridColumn: "1 / -1" }}>
                    <span className={styles.drawerLabel}>Observaciones</span>
                    <span className={styles.drawerValue}>{expediente.expObservaciones || "Sin observaciones"}</span>
                  </div>
                </div>
              ) : (
                <EmptyState
                  icon={<FileText size={32} />}
                  title="Sin expediente"
                  description="Este paciente no tiene expediente clínico registrado."
                />
              )}
            </Card>
          </>
        )}
      </Drawer>
    </div>
  )
}
