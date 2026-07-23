import { useState, useEffect } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import { MOCK_CONTENT } from "../mock/admin.mock"
import type { AdminContentItem } from "../types/admin.types"
import SearchBar from "../../../components/ui/SearchBar"
import Select from "../../../components/ui/Select"
import Badge from "../../../components/ui/Badge"
import Button from "../../../components/ui/Button"
import Modal from "../../../components/ui/Modal"
import Input from "../../../components/ui/Input"
import { Plus, Pencil, Trash2 } from "lucide-react"
import styles from "./AdminContent.module.css"

const TYPE_OPTIONS = [
  { value: "", label: "Todos los tipos" },
  { value: "seccion", label: "Sección" },
  { value: "ejercicio", label: "Ejercicio" },
  { value: "rutina", label: "Rutina" },
]

const TYPE_BADGE: Record<string, "primary" | "info" | "success"> = {
  seccion: "primary",
  ejercicio: "info",
  rutina: "success",
}

const TYPE_LABEL: Record<string, string> = {
  seccion: "Sección",
  ejercicio: "Ejercicio",
  rutina: "Rutina",
}

export default function AdminContent() {
  const { setTitle } = useTopBar()
  const [content, setContent] = useState<AdminContentItem[]>(MOCK_CONTENT)
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formNombre, setFormNombre] = useState("")
  const [formDesc, setFormDesc] = useState("")
  const [formTipo, setFormTipo] = useState<"seccion" | "ejercicio" | "rutina">("ejercicio")

  const filtered = content.filter((c) => {
    const matchSearch = !search || c.nombre.toLowerCase().includes(search.toLowerCase())
    const matchType = !typeFilter || c.tipo === typeFilter
    return matchSearch && matchType
  })

  useEffect(() => {
    setTitle("Gestión de contenido", `${content.length} elementos registrados`)
  }, [setTitle, content.length])

  const openCreate = () => {
    setEditingId(null)
    setFormNombre("")
    setFormDesc("")
    setFormTipo("ejercicio")
    setModalOpen(true)
  }

  const openEdit = (id: number) => {
    const item = content.find((c) => c.id === id)
    if (!item) return
    setEditingId(id)
    setFormNombre(item.nombre)
    setFormDesc(item.descripcion)
    setFormTipo(item.tipo)
    setModalOpen(true)
  }

  const handleSave = () => {
    if (!formNombre) return

    if (editingId) {
      setContent((prev) =>
        prev.map((c) =>
          c.id === editingId ? { ...c, nombre: formNombre, descripcion: formDesc, tipo: formTipo } : c
        )
      )
    } else {
      setContent((prev) => [
        ...prev,
        { id: Date.now(), nombre: formNombre, descripcion: formDesc, tipo: formTipo, estado: "activo" },
      ])
    }
    setModalOpen(false)
  }

  const handleDelete = (id: number) => {
    setContent((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar contenido..." />
          <Select label="" value={typeFilter} onChange={setTypeFilter} options={TYPE_OPTIONS} />
        </div>
        <Button icon={<Plus size={16} />} onClick={openCreate}>
          Nuevo contenido
        </Button>
      </div>

      <div className={styles.grid}>
        {filtered.map((item) => (
          <div key={item.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <Badge variant={TYPE_BADGE[item.tipo]} size="sm">
                {TYPE_LABEL[item.tipo]}
              </Badge>
              <Badge variant={item.estado === "activo" ? "success" : "neutral"} size="sm" dot>
                {item.estado === "activo" ? "Activo" : "Inactivo"}
              </Badge>
            </div>
            <h3 className={styles.cardTitle}>{item.nombre}</h3>
            <p className={styles.cardDesc}>{item.descripcion}</p>
            <div className={styles.cardActions}>
              <button className={styles.actionBtn} onClick={() => openEdit(item.id)}>
                <Pencil size={14} />
                Editar
              </button>
              <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(item.id)}>
                <Trash2 size={14} />
                Eliminar
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className={styles.empty}>No se encontró contenido</div>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Editar contenido" : "Nuevo contenido"}
        footer={
          <div className={styles.modalFooter}>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button onClick={handleSave}>{editingId ? "Guardar cambios" : "Crear"}</Button>
          </div>
        }
      >
        <div className={styles.form}>
          <Select
            label="Tipo"
            value={formTipo}
            onChange={(v) => setFormTipo(v as "seccion" | "ejercicio" | "rutina")}
            options={[
              { value: "seccion", label: "Sección" },
              { value: "ejercicio", label: "Ejercicio" },
              { value: "rutina", label: "Rutina" },
            ]}
          />
          <Input label="Nombre" value={formNombre} onChange={(e) => setFormNombre(e.target.value)} placeholder="Nombre del contenido" />
          <Input label="Descripción" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} placeholder="Descripción breve" />
        </div>
      </Modal>
    </div>
  )
}
