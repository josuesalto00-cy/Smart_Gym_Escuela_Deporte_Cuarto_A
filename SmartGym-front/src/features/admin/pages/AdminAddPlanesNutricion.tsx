import { useState, useEffect, useCallback } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import { adminService } from "../../../services/adminService"
import type { MockPlanNutricion } from "../mock/add.mock"
import SearchBar from "../../../components/ui/SearchBar"
import Select from "../../../components/ui/Select"
import Badge from "../../../components/ui/Badge"
import Button from "../../../components/ui/Button"
import Modal from "../../../components/ui/Modal"
import Input from "../../../components/ui/Input"
import { Plus, Pencil, Trash2, CheckCircle, Pause, StopCircle } from "lucide-react"
import styles from "./AdminAddPage.module.css"

const ESTADO_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "ACTIVO", label: "Activo" },
  { value: "FINALIZADO", label: "Finalizado" },
  { value: "SUSPENDIDO", label: "Suspendido" },
]

const ESTADO_BADGE: Record<string, "success" | "info" | "error"> = {
  ACTIVO: "success", FINALIZADO: "info", SUSPENDIDO: "error",
}

const ORIGEN_OPTIONS = [
  { value: "PROFESIONAL", label: "Profesional" },
  { value: "IA", label: "IA" },
  { value: "MIXTO", label: "Mixto" },
]

export default function AdminAddPlanesNutricion() {
  const { setTitle } = useTopBar()
  const [planes, setPlanes] = useState<MockPlanNutricion[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [estadoFilter, setEstadoFilter] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formPersonaId, setFormPersonaId] = useState("")
  const [formObjetivo, setFormObjetivo] = useState("")
  const [formInicio, setFormInicio] = useState("")
  const [formFin, setFormFin] = useState("")
  const [formOrigen, setFormOrigen] = useState("PROFESIONAL")
  const [formNutricionistaId, setFormNutricionistaId] = useState("")

  const fetchPlanes = useCallback(async () => {
    setLoading(true)
    const { data } = await adminService.getPlanesNutricion()
    setPlanes(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchPlanes()
  }, [fetchPlanes])

  const filtered = planes.filter((p) => {
    const matchSearch = !search || p.objetivo.toLowerCase().includes(search.toLowerCase()) || String(p.personaId).includes(search)
    const matchEstado = !estadoFilter || p.estado === estadoFilter
    return matchSearch && matchEstado
  })

  useEffect(() => {
    setTitle("Planes de Nutrición", `${planes.length} planes registrados`)
  }, [setTitle, planes.length])

  const openCreate = () => {
    setEditingId(null)
    setFormPersonaId(""); setFormObjetivo(""); setFormInicio(""); setFormFin(""); setFormOrigen("PROFESIONAL"); setFormNutricionistaId("")
    setModalOpen(true)
  }

  const openEdit = (id: number) => {
    const p = planes.find((x) => x.id === id)
    if (!p) return
    setEditingId(id)
    setFormPersonaId(String(p.personaId)); setFormObjetivo(p.objetivo); setFormInicio(p.fechaInicio); setFormFin(p.fechaFin); setFormOrigen(p.origen); setFormNutricionistaId(String(p.nutricionistaId))
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!formObjetivo || !formPersonaId) return
    const payload = {
      personaId: Number(formPersonaId),
      objetivo: formObjetivo,
      fechaInicio: formInicio,
      fechaFin: formFin,
      origen: formOrigen as MockPlanNutricion["origen"],
      nutricionistaId: Number(formNutricionistaId) || 0,
      estado: editingId ? (planes.find((p) => p.id === editingId)?.estado || "ACTIVO") : "ACTIVO",
    }
    if (editingId) {
      const { data } = await adminService.updatePlanNutricion(editingId, payload)
      setPlanes((prev) => prev.map((p) => p.id === editingId ? data : p))
    } else {
      const { data } = await adminService.createPlanNutricion(payload)
      setPlanes((prev) => [...prev, data])
    }
    setModalOpen(false)
  }

  const handleDelete = async (id: number) => {
    await adminService.deletePlanNutricion(id)
    setPlanes((prev) => prev.map((p) => p.id === id ? { ...p, estado: "SUSPENDIDO" } : p))
  }

  const handleActivar = async (id: number) => {
    const { data } = await adminService.activarPlanNutricion(id)
    setPlanes((prev) => prev.map((p) => {
      if (p.id === id) return data
      if (p.personaId === data.personaId && p.estado === "ACTIVO") return { ...p, estado: "FINALIZADO" }
      return p
    }))
  }

  const handleFinalizar = async (id: number) => {
    const { data } = await adminService.finalizarPlanNutricion(id)
    setPlanes((prev) => prev.map((p) => p.id === id ? data : p))
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar por objetivo o persona..." />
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
                <th className={styles.th}>Inicio</th>
                <th className={styles.th}>Fin</th>
                <th className={styles.th}>Estado</th>
                <th className={styles.th}>Origen</th>
                <th className={`${styles.th} ${styles.thRight}`}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className={styles.tr}>
                  <td className={styles.td}><span className={styles.name}>{p.objetivo}</span></td>
                  <td className={styles.td}>#{p.personaId}</td>
                  <td className={styles.td}>{p.fechaInicio}</td>
                  <td className={styles.td}>{p.fechaFin || "-"}</td>
                  <td className={styles.td}><Badge variant={ESTADO_BADGE[p.estado]} size="sm" dot>{p.estado}</Badge></td>
                  <td className={styles.td}>{p.origen === "IA" ? "IA" : p.origen === "MIXTO" ? "Mixto" : "Profesional"}</td>
                  <td className={styles.tdActions}>
                    {p.estado === "SUSPENDIDO" && (
                      <button className={styles.actionBtn} title="Activar" onClick={() => handleActivar(p.id)}><CheckCircle size={16} /></button>
                    )}
                    {p.estado === "ACTIVO" && (
                      <>
                        <button className={styles.actionBtn} title="Finalizar" onClick={() => handleFinalizar(p.id)}><StopCircle size={16} /></button>
                        <button className={styles.actionBtn} title="Suspender" onClick={() => handleDelete(p.id)}><Pause size={16} /></button>
                      </>
                    )}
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
          <Input label="ID Persona" value={formPersonaId} onChange={(e) => setFormPersonaId(e.target.value)} type="number" placeholder="Ej: 1" />
          <Input label="Objetivo" value={formObjetivo} onChange={(e) => setFormObjetivo(e.target.value)} placeholder="Ej: Pérdida de peso" />
          <Input label="Fecha inicio" value={formInicio} onChange={(e) => setFormInicio(e.target.value)} type="date" />
          <Input label="Fecha fin" value={formFin} onChange={(e) => setFormFin(e.target.value)} type="date" />
          <Select label="Origen" value={formOrigen} onChange={setFormOrigen} options={ORIGEN_OPTIONS} />
          <Input label="ID Nutricionista" value={formNutricionistaId} onChange={(e) => setFormNutricionistaId(e.target.value)} type="number" placeholder="Ej: 2" />
        </div>
      </Modal>
    </div>
  )
}
