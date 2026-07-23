import { useState, useEffect, useCallback } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import { adminService } from "../../../services/adminService"
import type { MockPlanEntreno } from "../mock/add.mock"
import SearchBar from "../../../components/ui/SearchBar"
import Select from "../../../components/ui/Select"
import Badge from "../../../components/ui/Badge"
import Button from "../../../components/ui/Button"
import Modal from "../../../components/ui/Modal"
import Input from "../../../components/ui/Input"
import { Plus, Pencil, Trash2 } from "lucide-react"
import styles from "./AdminAddPage.module.css"

const NIVEL_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "PRINCIPIANTE", label: "Principiante" },
  { value: "INTERMEDIO", label: "Intermedio" },
  { value: "AVANZADO", label: "Avanzado" },
]

const ESTADO_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "ACTIVO", label: "Activo" },
  { value: "PENDIENTE", label: "Pendiente" },
  { value: "FINALIZADO", label: "Finalizado" },
  { value: "SUSPENDIDO", label: "Suspendido" },
]

const ESTADO_BADGE: Record<string, "success" | "warning" | "info" | "error"> = {
  ACTIVO: "success", PENDIENTE: "warning", FINALIZADO: "info", SUSPENDIDO: "error",
}

const NIVEL_BADGE: Record<string, "success" | "warning" | "error"> = {
  PRINCIPIANTE: "success", INTERMEDIO: "warning", AVANZADO: "error",
}

export default function AdminAddPlanesEntreno() {
  const { setTitle } = useTopBar()
  const [planes, setPlanes] = useState<MockPlanEntreno[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [nivelFilter, setNivelFilter] = useState("")
  const [estadoFilter, setEstadoFilter] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formObjetivo, setFormObjetivo] = useState("")
  const [formNivel, setFormNivel] = useState("PRINCIPIANTE")
  const [formDuracion, setFormDuracion] = useState("")
  const [formPersona, setFormPersona] = useState("")

  const fetchPlanes = useCallback(async () => {
    setLoading(true)
    const { data } = await adminService.getPlanesEntreno()
    setPlanes(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchPlanes()
  }, [fetchPlanes])

  const filtered = planes.filter((p) => {
    const matchSearch = !search || p.objetivo.toLowerCase().includes(search.toLowerCase()) || p.persona.toLowerCase().includes(search.toLowerCase())
    const matchNivel = !nivelFilter || p.nivel === nivelFilter
    const matchEstado = !estadoFilter || p.estado === estadoFilter
    return matchSearch && matchNivel && matchEstado
  })

  useEffect(() => {
    setTitle("Planes de Entreno", `${planes.length} planes registrados`)
  }, [setTitle, planes.length])

  const openCreate = () => {
    setEditingId(null)
    setFormObjetivo(""); setFormNivel("PRINCIPIANTE"); setFormDuracion(""); setFormPersona("")
    setModalOpen(true)
  }

  const openEdit = (id: number) => {
    const p = planes.find((x) => x.id === id)
    if (!p) return
    setEditingId(id)
    setFormObjetivo(p.objetivo); setFormNivel(p.nivel); setFormDuracion(p.duracion); setFormPersona(p.persona)
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!formObjetivo) return
    if (editingId) {
      const { data } = await adminService.updatePlanEntreno(editingId, {
        objetivo: formObjetivo, nivel: formNivel, duracion: formDuracion, persona: formPersona,
      })
      setPlanes((prev) => prev.map((p) => p.id === editingId ? data : p))
    } else {
      const { data } = await adminService.createPlanEntreno({
        objetivo: formObjetivo, nivel: formNivel, duracion: formDuracion,
        estado: "PENDIENTE", origen: "profesional", persona: formPersona,
      })
      setPlanes((prev) => [...prev, data])
    }
    setModalOpen(false)
  }

  const handleDelete = async (id: number) => {
    await adminService.deletePlanEntreno(id)
    setPlanes((prev) => prev.filter((x) => x.id !== id))
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar por objetivo o persona..." />
          <Select label="" value={nivelFilter} onChange={setNivelFilter} options={NIVEL_OPTIONS} />
          <Select label="" value={estadoFilter} onChange={setEstadoFilter} options={ESTADO_OPTIONS} />
        </div>
        <Button icon={<Plus size={16} />} onClick={openCreate}>Nuevo plan</Button>
      </div>

      {loading ? (
        <div className={styles.empty}>Cargando planes...</div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Objetivo</th>
                <th className={styles.th}>Persona</th>
                <th className={styles.th}>Nivel</th>
                <th className={styles.th}>Duración</th>
                <th className={styles.th}>Estado</th>
                <th className={styles.th}>Origen</th>
                <th className={`${styles.th} ${styles.thRight}`}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className={styles.tr}>
                  <td className={styles.td}><span className={styles.name}>{p.objetivo}</span></td>
                  <td className={styles.td}>{p.persona}</td>
                  <td className={styles.td}><Badge variant={NIVEL_BADGE[p.nivel]} size="sm">{p.nivel}</Badge></td>
                  <td className={styles.td}>{p.duracion}</td>
                  <td className={styles.td}><Badge variant={ESTADO_BADGE[p.estado]} size="sm" dot>{p.estado}</Badge></td>
                  <td className={styles.td}>{p.origen === "ia" ? "IA" : "Profesional"}</td>
                  <td className={styles.tdActions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(p.id)}><Pencil size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(p.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className={styles.empty}>No se encontraron planes</div>}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Editar plan" : "Nuevo plan"}
        footer={<div className={styles.modalFooter}><Button variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button><Button onClick={handleSave}>{editingId ? "Guardar" : "Crear"}</Button></div>}>
        <div className={styles.form}>
          <Input label="Objetivo" value={formObjetivo} onChange={(e) => setFormObjetivo(e.target.value)} placeholder="Ej: Ganancia muscular" />
          <Input label="Persona" value={formPersona} onChange={(e) => setFormPersona(e.target.value)} placeholder="Nombre del usuario" />
          <Select label="Nivel" value={formNivel} onChange={setFormNivel} options={NIVEL_OPTIONS.slice(1)} />
          <Input label="Duración" value={formDuracion} onChange={(e) => setFormDuracion(e.target.value)} placeholder="Ej: 8 semanas" />
        </div>
      </Modal>
    </div>
  )
}
