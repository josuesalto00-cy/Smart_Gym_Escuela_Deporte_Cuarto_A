import { useState, useEffect, useCallback } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import { adminService } from "../../../services/adminService"
import type { MockPlanComida, MockPlanNutricion, MockComida } from "../mock/add.mock"
import SearchBar from "../../../components/ui/SearchBar"
import Select from "../../../components/ui/Select"
import Button from "../../../components/ui/Button"
import Modal from "../../../components/ui/Modal"
import Input from "../../../components/ui/Input"
import { Plus, Pencil, Trash2 } from "lucide-react"
import styles from "./AdminAddPage.module.css"

const DIA_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "LUNES", label: "Lunes" },
  { value: "MARTES", label: "Martes" },
  { value: "MIERCOLES", label: "Miércoles" },
  { value: "JUEVES", label: "Jueves" },
  { value: "VIERNES", label: "Viernes" },
  { value: "SABADO", label: "Sábado" },
  { value: "DOMINGO", label: "Domingo" },
]

const UNIDAD_OPTIONS = [
  { value: "GRAMOS", label: "Gramos" },
  { value: "MILILITROS", label: "Mililitros" },
  { value: "UNIDAD", label: "Unidad" },
  { value: "TAZA", label: "Taza" },
  { value: "CUCHARADA", label: "Cucharada" },
]

const DIA_BADGE: Record<string, "primary" | "info" | "success" | "warning" | "error" | "neutral"> = {
  LUNES: "primary", MARTES: "info", MIERCOLES: "success", JUEVES: "warning",
  VIERNES: "error", SABADO: "info", DOMINGO: "primary",
}

export default function AdminAddPlanComidas() {
  const { setTitle } = useTopBar()
  const [planComidas, setPlanComidas] = useState<MockPlanComida[]>([])
  const [planes, setPlanes] = useState<MockPlanNutricion[]>([])
  const [comidas, setComidas] = useState<MockComida[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [planFilter, setPlanFilter] = useState("")
  const [diaFilter, setDiaFilter] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formPlanId, setFormPlanId] = useState("")
  const [formComidaId, setFormComidaId] = useState("")
  const [formDia, setFormDia] = useState("LUNES")
  const [formHorario, setFormHorario] = useState("12:00:00")
  const [formCantidad, setFormCantidad] = useState("")
  const [formUnidad, setFormUnidad] = useState("GRAMOS")

  const fetchData = useCallback(async () => {
    setLoading(true)
    const [planesRes, comidasRes] = await Promise.all([
      adminService.getPlanesNutricion(),
      adminService.getComidas(),
    ])
    setPlanes(planesRes.data)
    setComidas(comidasRes.data)
    if (planesRes.data.length > 0) {
      setPlanFilter(String(planesRes.data[0].id))
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const fetchPlanComidas = useCallback(async (planId: number) => {
    const { data } = await adminService.getPlanComidas(planId)
    setPlanComidas((prev) => {
      const other = prev.filter((pc) => pc.planAlimentacionId !== planId)
      return [...other, ...data]
    })
  }, [])

  useEffect(() => {
    if (planFilter) {
      fetchPlanComidas(Number(planFilter))
    }
  }, [planFilter, fetchPlanComidas])

  const currentPlanComidas = planFilter
    ? planComidas.filter((pc) => pc.planAlimentacionId === Number(planFilter))
    : planComidas

  const filtered = currentPlanComidas.filter((pc) => {
    const matchSearch = !search || (() => {
      const c = comidas.find((x) => x.id === pc.comidaId)
      return c?.nombre.toLowerCase().includes(search.toLowerCase())
    })()
    const matchDia = !diaFilter || pc.diaSemana === diaFilter
    return matchSearch && matchDia
  })

  useEffect(() => {
    const plan = planes.find((p) => p.id === Number(planFilter))
    setTitle("Plan de Comidas", plan ? `Plan #${plan.id} - ${plan.objetivo}` : `${planComidas.length} comidas asignadas`)
  }, [setTitle, planes, planFilter, planComidas.length])

  const getComidaNombre = (comidaId: number) => comidas.find((c) => c.id === comidaId)?.nombre || `Comida #${comidaId}`
  const getPlanLabel = (planId: number) => {
    const p = planes.find((x) => x.id === planId)
    return p ? `#${p.id} ${p.objetivo}` : `Plan #${planId}`
  }

  const openCreate = () => {
    setEditingId(null)
    setFormPlanId(planFilter || (planes[0]?.id ? String(planes[0].id) : ""))
    setFormComidaId(comidas[0]?.id ? String(comidas[0].id) : "")
    setFormDia("LUNES"); setFormHorario("12:00:00"); setFormCantidad(""); setFormUnidad("GRAMOS")
    setModalOpen(true)
  }

  const openEdit = (id: number) => {
    const pc = planComidas.find((x) => x.id === id)
    if (!pc) return
    setEditingId(id)
    setFormPlanId(String(pc.planAlimentacionId)); setFormComidaId(String(pc.comidaId)); setFormDia(pc.diaSemana); setFormHorario(pc.horario); setFormCantidad(String(pc.cantidadPorPorcion)); setFormUnidad(pc.unidadMedida)
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!formPlanId || !formComidaId || !formCantidad) return
    const payload = {
      planAlimentacionId: Number(formPlanId),
      comidaId: Number(formComidaId),
      diaSemana: formDia,
      horario: formHorario,
      cantidadPorPorcion: Number(formCantidad),
      unidadMedida: formUnidad,
    }
    if (editingId) {
      const { data } = await adminService.updatePlanComida(editingId, payload)
      setPlanComidas((prev) => prev.map((pc) => pc.id === editingId ? data : pc))
    } else {
      const { data } = await adminService.createPlanComida(payload)
      setPlanComidas((prev) => [...prev, data])
    }
    setModalOpen(false)
  }

  const handleDelete = async (id: number) => {
    await adminService.deletePlanComida(id)
    setPlanComidas((prev) => prev.filter((x) => x.id !== id))
  }

  const planOptions = planes.map((p) => ({ value: String(p.id), label: `#${p.id} ${p.objetivo}` }))
  const comidaOptions = comidas.map((c) => ({ value: String(c.id), label: c.nombre }))

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <Select label="" value={planFilter} onChange={setPlanFilter} options={[{ value: "", label: "Todos los planes" }, ...planOptions]} />
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar comida..." />
          <Select label="" value={diaFilter} onChange={setDiaFilter} options={DIA_OPTIONS} />
        </div>
        <Button icon={<Plus size={16} />} onClick={openCreate}>Asignar comida</Button>
      </div>

      {loading ? (
        <div className={styles.empty}>Cargando datos...</div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Plan</th>
                <th className={styles.th}>Comida</th>
                <th className={styles.th}>Día</th>
                <th className={styles.th}>Horario</th>
                <th className={styles.th}>Cantidad</th>
                <th className={styles.th}>Unidad</th>
                <th className={`${styles.th} ${styles.thRight}`}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((pc) => (
                <tr key={pc.id} className={styles.tr}>
                  <td className={styles.td}><span className={styles.name}>{getPlanLabel(pc.planAlimentacionId)}</span></td>
                  <td className={styles.td}>{getComidaNombre(pc.comidaId)}</td>
                  <td className={styles.td}><Badge variant={DIA_BADGE[pc.diaSemana]} size="sm">{pc.diaSemana}</Badge></td>
                  <td className={styles.td}>{pc.horario}</td>
                  <td className={styles.td}>{pc.cantidadPorPorcion}</td>
                  <td className={styles.td}>{pc.unidadMedida}</td>
                  <td className={styles.tdActions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(pc.id)}><Pencil size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(pc.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className={styles.empty}>No se encontraron comidas asignadas</div>}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Editar asignación" : "Nueva asignación"}
        footer={<div className={styles.modalFooter}><Button variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button><Button onClick={handleSave}>{editingId ? "Guardar" : "Crear"}</Button></div>}>
        <div className={styles.form}>
          <Select label="Plan de alimentación" value={formPlanId} onChange={setFormPlanId} options={planOptions} />
          <Select label="Comida" value={formComidaId} onChange={setFormComidaId} options={comidaOptions} />
          <Select label="Día de la semana" value={formDia} onChange={setFormDia} options={DIA_OPTIONS.slice(1)} />
          <Input label="Horario" value={formHorario} onChange={(e) => setFormHorario(e.target.value)} placeholder="12:00:00" />
          <Input label="Cantidad por porción" value={formCantidad} onChange={(e) => setFormCantidad(e.target.value)} type="number" placeholder="200" />
          <Select label="Unidad de medida" value={formUnidad} onChange={setFormUnidad} options={UNIDAD_OPTIONS} />
        </div>
      </Modal>
    </div>
  )
}
