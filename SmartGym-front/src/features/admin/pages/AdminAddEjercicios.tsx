import { useState, useEffect, useCallback } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import { adminService } from "../../../services/adminService"
import type { MockEjercicio } from "../mock/add.mock"
import SearchBar from "../../../components/ui/SearchBar"
import Select from "../../../components/ui/Select"
import Badge from "../../../components/ui/Badge"
import Button from "../../../components/ui/Button"
import Modal from "../../../components/ui/Modal"
import Input from "../../../components/ui/Input"
import { Plus, Pencil, Trash2 } from "lucide-react"
import styles from "./AdminAddPage.module.css"

const GRUPO_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "PECHO", label: "Pecho" },
  { value: "ESPALDA", label: "Espalda" },
  { value: "PIERNAS", label: "Piernas" },
  { value: "HOMBROS", label: "Hombros" },
  { value: "BRAZOS", label: "Brazos" },
  { value: "ABDOMEN", label: "Abdomen" },
  { value: "GLUTEOS", label: "Glúteos" },
  { value: "FULL_BODY", label: "Full Body" },
  { value: "CARDIO", label: "Cardio" },
]

const TIPO_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "PESO_LIBRE", label: "Peso Libre" },
  { value: "CARDIO", label: "Cardio" },
  { value: "MAQUINA", label: "Máquina" },
]

const GRUPO_BADGE: Record<string, "primary" | "info" | "success" | "warning" | "error" | "neutral"> = {
  PECHO: "primary", ESPALDA: "info", PIERNAS: "success", HOMBROS: "warning",
  BRAZOS: "error", ABDOMEN: "primary", GLUTEOS: "info", FULL_BODY: "success", CARDIO: "warning",
}

export default function AdminAddEjercicios() {
  const { setTitle } = useTopBar()
  const [ejercicios, setEjercicios] = useState<MockEjercicio[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [grupoFilter, setGrupoFilter] = useState("")
  const [tipoFilter, setTipoFilter] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formNombre, setFormNombre] = useState("")
  const [formDesc, setFormDesc] = useState("")
  const [formGrupo, setFormGrupo] = useState("PECHO")
  const [formTipo, setFormTipo] = useState("MAQUINA")
  const [formEquipo, setFormEquipo] = useState("")
  const [formImagen, setFormImagen] = useState("")

  const fetchEjercicios = useCallback(async () => {
    setLoading(true)
    const { data } = await adminService.getEjercicios()
    setEjercicios(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchEjercicios()
  }, [fetchEjercicios])

  const filtered = ejercicios.filter((e) => {
    const matchSearch = !search || e.nombre.toLowerCase().includes(search.toLowerCase())
    const matchGrupo = !grupoFilter || e.grupoMuscular === grupoFilter
    const matchTipo = !tipoFilter || e.tipo === tipoFilter
    return matchSearch && matchGrupo && matchTipo
  })

  useEffect(() => {
    setTitle("Ejercicios", `${ejercicios.length} ejercicios registrados`)
  }, [setTitle, ejercicios.length])

  const openCreate = () => {
    setEditingId(null)
    setFormNombre(""); setFormDesc(""); setFormGrupo("PECHO"); setFormTipo("PESO_LIBRE"); setFormEquipo(""); setFormImagen("")
    setModalOpen(true)
  }

  const openEdit = (id: number) => {
    const e = ejercicios.find((x) => x.id === id)
    if (!e) return
    setEditingId(id)
    setFormNombre(e.nombre); setFormDesc(e.descripcion); setFormGrupo(e.grupoMuscular); setFormTipo(e.tipo); setFormEquipo(e.equipo); setFormImagen(e.imagenUrl ?? "")
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!formNombre) return
    if (editingId) {
      const { data } = await adminService.updateEjercicio(editingId, {
        nombre: formNombre, descripcion: formDesc, grupoMuscular: formGrupo, tipo: formTipo, equipo: formEquipo, imagenUrl: formImagen || undefined,
      })
      setEjercicios((prev) => prev.map((e) => e.id === editingId ? data : e))
    } else {
      const { data } = await adminService.createEjercicio({
        nombre: formNombre, descripcion: formDesc, grupoMuscular: formGrupo, tipo: formTipo, equipo: formEquipo, imagenUrl: formImagen || undefined,
      })
      setEjercicios((prev) => [...prev, data])
    }
    setModalOpen(false)
  }

  const handleDelete = async (id: number) => {
    await adminService.deleteEjercicio(id)
    setEjercicios((prev) => prev.filter((x) => x.id !== id))
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar ejercicios..." />
          <Select label="" value={grupoFilter} onChange={setGrupoFilter} options={GRUPO_OPTIONS} />
          <Select label="" value={tipoFilter} onChange={setTipoFilter} options={TIPO_OPTIONS} />
        </div>
        <Button icon={<Plus size={16} />} onClick={openCreate}>Nuevo ejercicio</Button>
      </div>

      {loading ? (
        <div className={styles.empty}>Cargando ejercicios...</div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Nombre</th>
                <th className={styles.th}>Grupo</th>
                <th className={styles.th}>Tipo</th>
                <th className={styles.th}>Equipo</th>
                <th className={`${styles.th} ${styles.thRight}`}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((e) => (
                <tr key={e.id} className={styles.tr}>
                  <td className={styles.td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {e.imagenUrl && (
                        <img src={e.imagenUrl} alt="" style={{ width: 36, height: 36, borderRadius: 4, objectFit: "cover" }} />
                      )}
                      <div>
                        <span className={styles.name}>{e.nombre}</span>
                        <span className={styles.sub}>{e.descripcion}</span>
                      </div>
                    </div>
                  </td>
                  <td className={styles.td}>
                    <Badge variant={GRUPO_BADGE[e.grupoMuscular] || "neutral"} size="sm">
                      {e.grupoMuscular.replace("_", " ")}
                    </Badge>
                  </td>
                  <td className={styles.td}>{e.tipo}</td>
                  <td className={styles.td}>{e.equipo}</td>
                  <td className={styles.tdActions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(e.id)}><Pencil size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(e.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className={styles.empty}>No se encontraron ejercicios</div>}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Editar ejercicio" : "Nuevo ejercicio"}
        footer={<div className={styles.modalFooter}><Button variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button><Button onClick={handleSave}>{editingId ? "Guardar" : "Crear"}</Button></div>}>
        <div className={styles.form}>
          <Input label="Nombre" value={formNombre} onChange={(e) => setFormNombre(e.target.value)} placeholder="Nombre del ejercicio" />
          <Input label="Descripción" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} placeholder="Descripción" />
          <Select label="Grupo muscular" value={formGrupo} onChange={setFormGrupo} options={GRUPO_OPTIONS.slice(1)} />
          <Select label="Tipo" value={formTipo} onChange={setFormTipo} options={TIPO_OPTIONS.slice(1)} />
          <Input label="Equipo" value={formEquipo} onChange={(e) => setFormEquipo(e.target.value)} placeholder="Equipo necesario" />
          <Input label="URL de imagen" type="url" value={formImagen} onChange={(e) => setFormImagen(e.target.value)} placeholder="https://ejemplo.com/imagen.jpg" />
        </div>
      </Modal>
    </div>
  )
}
