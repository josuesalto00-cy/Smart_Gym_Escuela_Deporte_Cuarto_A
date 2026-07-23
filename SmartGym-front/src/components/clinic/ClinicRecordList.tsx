import { useState } from "react"
import { Eye, FolderOpen } from "lucide-react"
import { Card, Drawer, EmptyState } from "../ui"
import type { Expediente } from "../../types/progress"
import styles from "./clinicList.module.css"

interface Props {
  expediente: Expediente | null
}

export default function ClinicRecordList({ expediente }: Props) {
  const [showDrawer, setShowDrawer] = useState(false)

  if (!expediente) {
    return (
      <div className={styles.section}>
        <div className={styles.divider} />
        <Card padding="lg">
          <EmptyState
            icon={<FolderOpen size={40} />}
            title="Sin expediente"
            description="No se encontró un expediente para tu perfil."
          />
        </Card>
      </div>
    )
  }

  const formatFecha = (fecha: string) => {
    if (!fecha) return "—"
    const d = new Date(fecha)
    if (isNaN(d.getTime())) return fecha
    return d.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" })
  }

  return (
    <div className={styles.section}>
      <div className={styles.divider} />

      <Card padding="lg">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Tu expediente</h2>
          <p className={styles.sectionDescription}>Información de tu expediente clínico.</p>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className="th">Fecha apertura</th>
                <th className="th">Apto para entrenar</th>
                <th className="th">Próxima revisión</th>
                <th className="th" style={{ textAlign: "center" }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="td">{formatFecha(expediente.expFechaApertura)}</td>
                <td className="td" style={{ textAlign: "center" }}>
                  <span className={expediente.expAptoEntrenar ? styles.booleanTrue : styles.booleanFalse}>
                    {expediente.expAptoEntrenar ? "Sí" : "No"}
                  </span>
                </td>
                <td className="td">{expediente.expProximaRevision ? formatFecha(expediente.expProximaRevision) : "—"}</td>
                <td className="td" style={{ textAlign: "center" }}>
                  <div className={styles.tableActions}>
                    <button className={`${styles.actionBtn} ${styles.view}`} title="Ver detalle" onClick={() => setShowDrawer(true)}>
                      <Eye size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Drawer isOpen={showDrawer} onClose={() => setShowDrawer(false)} title="Detalle del Expediente">
        <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Datos del Expediente</span>}>
          <div className={styles.drawerGrid}>
            <div className={styles.drawerGridItem}>
              <span className={styles.drawerLabel}>Fecha de apertura</span>
              <span className={styles.drawerValue}>{formatFecha(expediente.expFechaApertura)}</span>
            </div>
            <div className={styles.drawerGridItem}>
              <span className={styles.drawerLabel}>Última actualización</span>
              <span className={styles.drawerValue}>{formatFecha(expediente.expFechaActualizacion)}</span>
            </div>
          </div>
        </Card>

        <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Evaluación</span>}>
          <div className={styles.drawerGrid}>
            <div className={styles.drawerGridItem}>
              <span className={styles.drawerLabel}>Apto para entrenar</span>
              <span className={expediente.expAptoEntrenar ? styles.booleanTrue : styles.booleanFalse}>
                {expediente.expAptoEntrenar ? "Sí" : "No"}
              </span>
            </div>
            <div className={styles.drawerGridItem}>
              <span className={styles.drawerLabel}>Próxima revisión</span>
              <span className={styles.drawerValue}>{expediente.expProximaRevision ? formatFecha(expediente.expProximaRevision) : "Sin programar"}</span>
            </div>
          </div>
        </Card>

        <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Observaciones</span>}>
          <p className={styles.drawerValue}>{expediente.expObservaciones || "Sin observaciones"}</p>
        </Card>
      </Drawer>
    </div>
  )
}
