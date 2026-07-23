import { useState, useEffect, useMemo } from "react"
import { Eye, ClipboardList } from "lucide-react"
import { Card, SearchBar, Select, Table, Drawer, EmptyState } from "../ui"
import StatusBadge from "../ui/StatusBadge"
import { clinicaService } from "../../services/clinicaService"
import type { Expediente } from "../../types/progress"
import styles from "./clinicList.module.css"

const ESTADO_FILTER_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "ACTIVO", label: "Activo" },
  { value: "FINALIZADO", label: "Finalizado" },
  { value: "CRONICO", label: "Crónico" },
]

const SORT_OPTIONS = [
  { value: "fechaDesc", label: "Más reciente" },
  { value: "fechaAsc", label: "Más antiguo" },
]

const TABLE_COLUMNS = [
  { key: "tipo", label: "Tipo" },
  { key: "estado", label: "Estado", width: "140px" },
  { key: "zonaAfectada", label: "Zona afectada" },
  { key: "fechaInicio", label: "Fecha inicio", width: "120px" },
  { key: "fechaFin", label: "Fecha fin", width: "120px" },
  { key: "descripcion", label: "Descripción" },
  { key: "acciones", label: "Acciones", align: "center" as const, width: "80px" },
]

interface HistorialRow {
  id: number
  tipo: string
  estado: string
  zonaAfectada: string
  fechaInicio: string
  fechaFin: string
  descripcion: string
}

const TIPO_LABELS: Record<string, string> = {
  LESION: "Lesión",
  RESTRICION: "Restricción",
  ENFERMEDAD: "Enfermedad",
  CIRUGIA: "Cirugía",
  OTRO: "Otro",
}

const ESTADO_LABELS: Record<string, string> = {
  ACTIVO: "Activo",
  FINALIZADO: "Finalizado",
  CRONICO: "Crónico",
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

export default function ClinicHistoryList({ expediente, refreshKey = 0 }: Props) {
  const [data, setData] = useState<HistorialRow[]>([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [estadoFilter, setEstadoFilter] = useState("")
  const [sortOrder, setSortOrder] = useState("fechaDesc")
  const [selectedRecord, setSelectedRecord] = useState<HistorialRow | null>(null)

  useEffect(() => {
    if (!expediente) return
    setLoading(true)
    clinicaService.getHistorialByExpediente(expediente.expId)
      .then((res) => {
        const items = Array.isArray(res.data) ? res.data : []
        setData(items.map((r: Record<string, unknown>) => ({
          id: r.hisId as number,
          tipo: (r.hisTipo as string) || "",
          estado: (r.hisEstado as string) || "",
          zonaAfectada: (r.hisZona as string) || "",
          fechaInicio: (r.hisFechaInicio as string) || "",
          fechaFin: (r.hisFechaFin as string) || "",
          descripcion: (r.hisDescripcion as string) || "",
        })))
      })
      .catch(() => setData([]))
      .finally(() => setLoading(false))
  }, [expediente, refreshKey])

  const filteredData = useMemo(() => {
    let filtered = [...data]

    if (search) {
      const q = search.toLowerCase()
      filtered = filtered.filter(
        (r) =>
          r.tipo.toLowerCase().includes(q) ||
          r.zonaAfectada.toLowerCase().includes(q) ||
          r.descripcion.toLowerCase().includes(q)
      )
    }

    if (estadoFilter) {
      filtered = filtered.filter((r) => r.estado === estadoFilter)
    }

    filtered.sort((a, b) => {
      const tA = a.fechaInicio ? new Date(a.fechaInicio).getTime() : 0
      const tB = b.fechaInicio ? new Date(b.fechaInicio).getTime() : 0
      return sortOrder === "fechaDesc" ? tB - tA : tA - tB
    })

    return filtered
  }, [data, search, estadoFilter, sortOrder])

  return (
    <div className={styles.section}>
      <div className={styles.divider} />

      <Card padding="lg">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Registros existentes</h2>
          <p className={styles.sectionDescription}>Visualiza la información previamente registrada.</p>
        </div>

        <div className={styles.toolbar}>
          <div className={styles.toolbarSearch}>
            <SearchBar value={search} onChange={setSearch} placeholder="Buscar por tipo o zona..." />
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
              icon={<ClipboardList size={40} />}
              title="Cargando..."
              description=""
            />
          ) : filteredData.length === 0 ? (
            <EmptyState
              icon={<ClipboardList size={40} />}
              title="Sin registros"
              description="No se encontraron registros con los filtros aplicados."
            />
          ) : (
            <Table columns={TABLE_COLUMNS}>
              {filteredData.map((record) => (
                <tr key={record.id}>
                  <td className="td">{TIPO_LABELS[record.tipo] || record.tipo}</td>
                  <td className="td"><StatusBadge status={ESTADO_LABELS[record.estado] || record.estado} /></td>
                  <td className="td">{record.zonaAfectada}</td>
                  <td className="td">{formatFecha(record.fechaInicio)}</td>
                  <td className="td">{record.fechaFin ? formatFecha(record.fechaFin) : "—"}</td>
                  <td className="td" style={{ maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{record.descripcion}</td>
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

      <Drawer isOpen={!!selectedRecord} onClose={() => setSelectedRecord(null)} title="Detalle del Historial">
        {selectedRecord && (
          <>
            <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Información General</span>}>
              <div className={styles.drawerGrid}>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Tipo</span>
                  <span className={styles.drawerValue}>{TIPO_LABELS[selectedRecord.tipo] || selectedRecord.tipo}</span>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Estado</span>
                  <StatusBadge status={ESTADO_LABELS[selectedRecord.estado] || selectedRecord.estado} />
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Zona afectada</span>
                  <span className={styles.drawerValue}>{selectedRecord.zonaAfectada}</span>
                </div>
              </div>
            </Card>

            <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Período</span>}>
              <div className={styles.drawerGrid}>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Fecha inicio</span>
                  <span className={styles.drawerValue}>{formatFecha(selectedRecord.fechaInicio)}</span>
                </div>
                <div className={styles.drawerGridItem}>
                  <span className={styles.drawerLabel}>Fecha fin</span>
                  <span className={styles.drawerValue}>{selectedRecord.fechaFin ? formatFecha(selectedRecord.fechaFin) : "En curso"}</span>
                </div>
              </div>
            </Card>

            <Card padding="md" header={<span style={{ fontWeight: 600, fontSize: "14px" }}>Descripción</span>}>
              <p className={styles.drawerValue}>{selectedRecord.descripcion}</p>
            </Card>
          </>
        )}
      </Drawer>
    </div>
  )
}
