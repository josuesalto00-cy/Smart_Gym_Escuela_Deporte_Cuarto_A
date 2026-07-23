import { useState, useEffect, useCallback } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import { adminService } from "../../../services/adminService"
import type { MockLugar } from "../mock/add.mock"
import SearchBar from "../../../components/ui/SearchBar"
import Badge from "../../../components/ui/Badge"
import Button from "../../../components/ui/Button"
import Modal from "../../../components/ui/Modal"
import Input from "../../../components/ui/Input"
import Select from "../../../components/ui/Select"
import { Plus, Pencil, Trash2, Users, Clock, MapPin } from "lucide-react"
import styles from "./AdminAddLugares.module.css"

const ESTADO_OPTIONS = [
  { value: "", label: "Todos" },
  { value: "disponible", label: "Disponible" },
  { value: "completo", label: "Completo" },
  { value: "mantenimiento", label: "Mantenimiento" },
]

const ESTADO_BADGE: Record<string, "success" | "warning" | "error"> = {
  disponible: "success",
  completo: "warning",
  mantenimiento: "error",
}

const ESTADO_LABEL: Record<string, string> = {
  disponible: "Disponible",
  completo: "Completo",
  mantenimiento: "Mantenimiento",
}

export default function AdminAddLugares() {
  const { setTitle } = useTopBar()
  const [lugares, setLugares] = useState<MockLugar[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [estadoFilter, setEstadoFilter] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formNombre, setFormNombre] = useState("")
  const [formDesc, setFormDesc] = useState("")
  const [formCap, setFormCap] = useState("")
  const [formHoraInicio, setFormHoraInicio] = useState("06:00")
  const [formHoraFin, setFormHoraFin] = useState("22:00")
  const [formEstado, setFormEstado] = useState("disponible")
  const [formImagen, setFormImagen] = useState("")

  const fetchLugares = useCallback(async () => {
    setLoading(true)
    const { data } = await adminService.getLugares()
    setLugares(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchLugares()
  }, [fetchLugares])

  const filtered = lugares.filter((l) => {
    const matchSearch = !search || l.nombre.toLowerCase().includes(search.toLowerCase())
    const matchEstado = !estadoFilter || l.estado === estadoFilter
    return matchSearch && matchEstado
  })

  useEffect(() => {
    setTitle("Lugares", `${lugares.length} espacios registrados`)
  }, [setTitle, lugares.length])

  const openCreate = () => {
    setEditingId(null)
    setFormNombre(""); setFormDesc(""); setFormCap(""); setFormHoraInicio("06:00"); setFormHoraFin("22:00"); setFormEstado("disponible"); setFormImagen("")
    setModalOpen(true)
  }

  const openEdit = (id: number) => {
    const l = lugares.find((x) => x.id === id)
    if (!l) return
    setEditingId(id)
    setFormNombre(l.nombre); setFormDesc(l.descripcion); setFormCap(String(l.capacidad))
    const partes = l.horario.split(" - ")
    setFormHoraInicio(partes[0] || "06:00"); setFormHoraFin(partes[1] || "22:00")
    setFormEstado(l.estado); setFormImagen(l.imagenUrl || "")
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!formNombre) return
    const horario = `${formHoraInicio} - ${formHoraFin}`

    if (editingId) {
      const { data } = await adminService.updateLugar(editingId, {
        nombre: formNombre, descripcion: formDesc, capacidad: Number(formCap),
        horario, estado: formEstado as MockLugar["estado"],
        imagenUrl: formImagen || undefined,
      })
      setLugares((prev) => prev.map((l) => l.id === editingId ? data : l))
    } else {
      const { data } = await adminService.createLugar({
        nombre: formNombre, descripcion: formDesc,
        capacidad: Number(formCap), horario,
        estado: formEstado as MockLugar["estado"], cuposDisponibles: Number(formCap),
        imagenUrl: formImagen || undefined,
      })
      setLugares((prev) => [...prev, data])
    }
    setModalOpen(false)
  }

  const handleDelete = async (id: number) => {
    await adminService.deleteLugar(id)
    setLugares((prev) => prev.filter((x) => x.id !== id))
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar lugares..." />
          <Select label="" value={estadoFilter} onChange={setEstadoFilter} options={ESTADO_OPTIONS} />
        </div>
        <Button icon={<Plus size={16} />} onClick={openCreate}>Nuevo lugar</Button>
      </div>

      {loading ? (
        <div className={styles.empty}>Cargando lugares...</div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((l) => (
            <div key={l.id} className={styles.card}>
              <div className={styles.imageArea}>
                {l.imagenUrl ? (
                  <img src={l.imagenUrl} alt={l.nombre} className={styles.image} />
                ) : (
                  <div className={styles.placeholder}>
                    <MapPin size={32} />
                  </div>
                )}
              </div>

              <div className={styles.content}>
                <div className={styles.header}>
                  <h3 className={styles.name}>{l.nombre}</h3>
                  <Badge variant={ESTADO_BADGE[l.estado]} size="sm" dot>
                    {ESTADO_LABEL[l.estado]}
                  </Badge>
                </div>

                <p className={styles.description}>{l.descripcion}</p>

                <div className={styles.details}>
                  <span className={styles.detail}>
                    <Users size={14} className={styles.detailIcon} /> Capacidad: {l.capacidad}
                  </span>
                  <span className={styles.detail}>
                    <Users size={14} className={styles.detailIcon} /> Cupos: {l.cuposDisponibles}/{l.capacidad}
                  </span>
                  <span className={styles.detail}>
                    <Clock size={14} className={styles.detailIcon} /> {l.horario}
                  </span>
                </div>

                <div className={styles.cardActions}>
                  <button className={styles.actionBtn} onClick={() => openEdit(l.id)}>
                    <Pencil size={14} /> Editar
                  </button>
                  <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(l.id)}>
                    <Trash2 size={14} /> Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div className={styles.empty}>No se encontraron lugares</div>}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Editar lugar" : "Nuevo lugar"}
        footer={<div className={styles.modalFooter}><Button variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button><Button onClick={handleSave}>{editingId ? "Guardar" : "Crear"}</Button></div>}>
        <div className={styles.form}>
          <Input label="Nombre" value={formNombre} onChange={(e) => setFormNombre(e.target.value)} placeholder="Nombre del lugar" />
          <Input label="Descripción" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} placeholder="Descripción del espacio" />
          <Input label="URL de imagen" value={formImagen} onChange={(e) => setFormImagen(e.target.value)} placeholder="https://ejemplo.com/imagen.jpg" />
          <Input label="Capacidad" value={formCap} onChange={(e) => setFormCap(e.target.value)} placeholder="Número máximo de personas" type="number" />
          <Input label="Hora de apertura" value={formHoraInicio} onChange={(e) => setFormHoraInicio(e.target.value)} type="time" />
          <Input label="Hora de cierre" value={formHoraFin} onChange={(e) => setFormHoraFin(e.target.value)} type="time" />
          <Select label="Estado" value={formEstado} onChange={setFormEstado} options={[{ value: "disponible", label: "Disponible" }, { value: "completo", label: "Completo" }, { value: "mantenimiento", label: "Mantenimiento" }]} />
        </div>
      </Modal>
    </div>
  )
}
