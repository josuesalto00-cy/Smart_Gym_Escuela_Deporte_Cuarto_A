import { useState, useEffect, useMemo, useCallback } from "react"
import { Eye, AlertTriangle } from "lucide-react"
import { Card, SearchBar, Select, Table, Drawer, EmptyState } from "../ui"
import StatusBadge from "../ui/StatusBadge"
import { clinicaService } from "../../services/clinicaService"
import { personaService } from "../../services/personaService"
import type { Expediente } from "../../types/progress"
import styles from "./clinicList.module.css"

const ESTADO_FILTER_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "Pendiente", label: "Pendiente" },
  { value: "Resuelta", label: "Resuelta" },
]

const SORT_OPTIONS = [
  { value: "fechaDesc", label: "Más reciente" },
  { value: "fechaAsc", label: "Más antiguo" },
]

const TABLE_COLUMNS = [
  { key: "origen", label: "Origen" },
  { key: "tipo", label: "Tipo" },
  { key: "fecha", label: "Fecha", width: "110px" },
  { key: "reporte", label: "Reporte", width: "80px" },
  { key: "frecuenciaCardiaca", label: "Frec. cardíaca", width: "110px" },
  { key: "volumenSemanal", label: "Volumen sem.", width: "100px" },
  { key: "estado", label: "Estado", width: "120px" },
  { key: "acciones", label: "Acciones", align: "center" as const, width: "80px" },
]

interface AlertaRow {
  id: number
  origen: string
  tipo: string
  fecha: string
  reporte: number
  frecuenciaCardiaca: number
  volumenSemanal: number
  atendida: boolean
  referenciaRegistro: string
  profesionalNombre: string
}

const ORIGEN_LABELS: Record<string, string> = {
  SISTEMA: "Sistema Automático",
  PROFESIONAL: "Profesional",
  IA: "IA",
}

const TIPO_LABELS: Record<string, string> = {
  SOBREESFUERZO: "Sobreesfuerzo",
  RPE_ALTO: "RPE Alto",
  RIESGO_LESION: "Riesgo de Lesión",
}

function formatFecha(fecha: string) {
  if (!fecha) return "—"
  const d = new Date(fecha)
  if (isNaN(d.getTime())) return fecha
  return d.toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" })
}

interface Props {
  expediente: Expediente | null
  refreshKey?: number
}

export default function ClinicAlertsList({ expediente, refreshKey = 0 }: Props) {
  const [data, setData] = useState<AlertaRow[]>([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [estadoFilter, setEstadoFilter] = useState("")
  const [sortOrder, setSortOrder] = useState("fechaDesc")
  const [selectedRecord, setSelectedRecord] = useState<AlertaRow | null>(null)

  const fetchData = useCallback(async () => {
    if (!expediente) return
    setLoading(true)
    try {
      const res = await clinicaService.getAlertasByExpediente(expediente.expId)
      const items = Array.isArray(res.data) ? res.data : []
      const rows = await Promise.all(
        items.map(async (r: Record<string, unknown>) => {
          let nombre = `Prof. #${r.aleProId}`
          try {
            const { data: persona } = await personaService.getPersonaById(r.aleProId as number)
            nombre = `${persona.perNombres} ${persona.perApellidos}`
          } catch { /* keep default */ }
          return {
            id: r.aleId as number,
            origen: (r.aleOrigen as string) || "",
            tipo: (r.aleTipo as string) || "",
            fecha: (r.aleFecha as string) || "",
            reporte: (r.aleReporteSesion as number) || 0,
            frecuenciaCardiaca: (r.aleFrecuenciaCardiacaEjercicio as number) || 0,
            volumenSemanal: (r.aleVolumenSemanal as number) || 0,
            atendida: (r.aleAtendida as boolean) || false,
            referenciaRegistro: (r.aleReferenciaId as string) || "",
            profesionalNombre: nombre,
          }
        })
      )
      setData(rows)
    } catch {
      setData([])
    } finally {
      setLoading(false)
    }
  }, [expediente])

  useEffect(() => {
    fetchData()
  }, [fetchData, refreshKey])

  const filteredData = useMemo(() => {
    let filtered = [...data]

    if (search) {
      const q = search.toLowerCase()
      filtered = filtered.filter(
        (r) =>
          r.origen.toLowerCase().includes(q) ||
          r.tipo.toLowerCase().includes(q) ||
          r.profesionalNombre.toLowerCase().includes(q)
      )
    }

    if (estadoFilter) {
      const isResuelta = estadoFilter === "Resuelta"
      filtered = filtered.filter((r) => r.atendida === isResuelta)
    }

    filtered.sort((a, b) => {
      const tA = a.fecha ? new Date(a.fecha).getTime() : 0
      const tB = b.fecha ? new Date(b.fecha).getTime() : 0
      return sortOrder === "fechaDesc" ? tB - tA : tA - tB
    })

    return filtered
  }, [data, search, estadoFilter, sortOrder])

  return (
    <div className={styles.section}>
      <div className={styles.divider} />

      <Card padding="lg">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Alertas registradas</h2>
          <p className={styles.sectionDescription}>Visualiza la información previamente registrada.</p>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.toolbarSearch}>
            <SearchBar value={search} onChange={setSearch} placeholder="Buscar por profesional, origen o tipo..." />
          </div>
          <div className={styles.toolbarFilter}>
            <Select label="" value={estadoFilter} options={ESTADO_FILTER_OPTIONS} onChange={setEstadoFilter} placeholder="Estado" />
          </div>
          <div className={styles.toolbarSort}>
            <Select label="" value={sortOrder} options={SORT_OPTIONS} onChange={setSortOrder} />
          </div>
          <span className={styles.count}>{filteredData.length} registros</span>
        </div>

        <div className={styles.tableWrapper}>
          {!expediente || loading ? (
            <EmptyState
              icon={<AlertTriangle size={40} />}
              title="Cargando..."
              description=""
            />
          ) : filteredData.length === 0 ? (
            <EmptyState
              icon={<AlertTriangle size={40} />}
              title="Sin alertas"
              description="No se encontraron alertas con los filtros aplicados."
            />
          ) : (
            <Table columns={TABLE_COLUMNS}>
              {filteredData.map((record) => (
                <tr key={record.id}>
                  <td className="td">{ORIGEN_LABELS[record.origen] || record.origen}</td>
                  <td className="td">{TIPO_LABELS[record.tipo] || record.tipo}</td>
                  <td className="td">{formatFecha(record.fecha)}</td>
                  <td className="td" style={{ textAlign: "center" }}>{record.reporte}</td>
                  <td className="td" style={{ textAlign: "center" }}>{record.frecuenciaCardiaca} bpm</td>
                  <td className="td" style={{ textAlign: "center" }}>{record.volumenSemanal}%</td>
                  <td className="td"><StatusBadge status={record.atendida ? "Resuelta" : "Pendiente"} /></td>
                  <td className="td" style={{ textAlign: "center" }}>
                    <div className={styles.tableActions}>
                      <button className={`${styles.actionBtn} ${styles.view}`} title="Ver detalle" onClick={() => setSelectedRecord(record)}>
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

      <Drawer isOpen={!!selectedRecord} onClose={() => setSelectedRecord(null)} title="Detalle de Alerta">
        {selectedRecord && (
          <>
            <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Información</span>}>
              <div className={styles.drawerGrid}>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Profesional</span>
                  <span className={styles.drawerValue}>{selectedRecord.profesionalNombre}</span>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Origen</span>
                  <span className={styles.drawerValue}>{ORIGEN_LABELS[selectedRecord.origen] || selectedRecord.origen}</span>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Tipo de alerta</span>
                  <span className={styles.drawerValue}>{TIPO_LABELS[selectedRecord.tipo] || selectedRecord.tipo}</span>
                </div>
              </div>
            </Card>

            <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Indicadores</span>}>
              <div className={styles.drawerGrid}>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Fecha</span>
                  <span className={styles.drawerValue}>{formatFecha(selectedRecord.fecha)}</span>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Reporte de sesión</span>
                  <span className={styles.drawerValue}>{selectedRecord.reporte} / 10</span>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Frecuencia cardíaca</span>
                  <span className={styles.drawerValue}>{selectedRecord.frecuenciaCardiaca} bpm</span>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Volumen semanal</span>
                  <span className={styles.drawerValue}>{selectedRecord.volumenSemanal}%</span>
                </div>
              </div>
            </Card>

            <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Seguimiento</span>}>
              <div className={styles.drawerGrid}>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Referencia del registro</span>
                  <span className={styles.drawerValue}>{selectedRecord.referenciaRegistro || "—"}</span>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Estado</span>
                  <StatusBadge status={selectedRecord.atendida ? "Resuelta" : "Pendiente"} />
                </div>
              </div>
            </Card>
          </>
        )}
      </Drawer>
    </div>
  )
}
