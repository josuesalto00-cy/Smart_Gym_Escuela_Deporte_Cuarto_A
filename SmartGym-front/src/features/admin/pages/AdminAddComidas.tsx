import { useState, useEffect, useCallback } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import { adminService } from "../../../services/adminService"
import type { MockComida } from "../mock/add.mock"
import SearchBar from "../../../components/ui/SearchBar"
import Button from "../../../components/ui/Button"
import Modal from "../../../components/ui/Modal"
import Input from "../../../components/ui/Input"
import { Plus, Pencil, Trash2 } from "lucide-react"
import styles from "./AdminAddPage.module.css"

export default function AdminAddComidas() {
  const { setTitle } = useTopBar()
  const [comidas, setComidas] = useState<MockComida[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formNombre, setFormNombre] = useState("")
  const [formDesc, setFormDesc] = useState("")
  const [formCalorias, setFormCalorias] = useState("")
  const [formProteinas, setFormProteinas] = useState("")
  const [formCarbos, setFormCarbos] = useState("")
  const [formGrasas, setFormGrasas] = useState("")
  const [formImagen, setFormImagen] = useState("")

  const fetchComidas = useCallback(async () => {
    setLoading(true)
    const { data } = await adminService.getComidas()
    setComidas(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchComidas()
  }, [fetchComidas])

  const filtered = comidas.filter((c) => {
    return !search || c.nombre.toLowerCase().includes(search.toLowerCase())
  })

  useEffect(() => {
    setTitle("Comidas", `${comidas.length} comidas registradas`)
  }, [setTitle, comidas.length])

  const openCreate = () => {
    setEditingId(null)
    setFormNombre(""); setFormDesc(""); setFormCalorias(""); setFormProteinas(""); setFormCarbos(""); setFormGrasas(""); setFormImagen("")
    setModalOpen(true)
  }

  const openEdit = (id: number) => {
    const c = comidas.find((x) => x.id === id)
    if (!c) return
    setEditingId(id)
    setFormNombre(c.nombre); setFormDesc(c.descripcion); setFormCalorias(String(c.calorias)); setFormProteinas(String(c.proteinas)); setFormCarbos(String(c.carbohidratos)); setFormGrasas(String(c.grasas)); setFormImagen(c.imagenUrl ?? "")
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!formNombre) return
    const payload = {
      nombre: formNombre,
      descripcion: formDesc,
      calorias: Number(formCalorias) || 0,
      proteinas: Number(formProteinas) || 0,
      carbohidratos: Number(formCarbos) || 0,
      grasas: Number(formGrasas) || 0,
      imagenUrl: formImagen || undefined,
    }
    if (editingId) {
      const { data } = await adminService.updateComida(editingId, payload)
      setComidas((prev) => prev.map((c) => c.id === editingId ? data : c))
    } else {
      const { data } = await adminService.createComida(payload)
      setComidas((prev) => [...prev, data])
    }
    setModalOpen(false)
  }

  const handleDelete = async (id: number) => {
    await adminService.deleteComida(id)
    setComidas((prev) => prev.filter((x) => x.id !== id))
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar comidas..." />
        </div>
        <Button icon={<Plus size={16} />} onClick={openCreate}>Nueva comida</Button>
      </div>

      {loading ? (
        <div className={styles.empty}>Cargando comidas...</div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Nombre</th>
                <th className={styles.th}>Calorías</th>
                <th className={styles.th}>Proteínas</th>
                <th className={styles.th}>Carbohidratos</th>
                <th className={styles.th}>Grasas</th>
                <th className={`${styles.th} ${styles.thRight}`}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className={styles.tr}>
                  <td className={styles.td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {c.imagenUrl && (
                        <img src={c.imagenUrl} alt="" style={{ width: 36, height: 36, borderRadius: 4, objectFit: "cover" }} />
                      )}
                      <div style={{ minWidth: 0 }}>
                        <span className={styles.name} style={{ display: "block", maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.nombre}</span>
                        <span className={styles.sub} style={{ maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.descripcion}</span>
                      </div>
                    </div>
                  </td>
                  <td className={styles.td}>{c.calorias} kcal</td>
                  <td className={styles.td}>{c.proteinas}g</td>
                  <td className={styles.td}>{c.carbohidratos}g</td>
                  <td className={styles.td}>{c.grasas}g</td>
                  <td className={styles.tdActions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(c.id)}><Pencil size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(c.id)}><Trash2 size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className={styles.empty}>No se encontraron comidas</div>}
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? "Editar comida" : "Nueva comida"}
        footer={<div className={styles.modalFooter}><Button variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button><Button onClick={handleSave}>{editingId ? "Guardar" : "Crear"}</Button></div>}>
        <div className={styles.form}>
          <Input label="Nombre" value={formNombre} onChange={(e) => setFormNombre(e.target.value)} placeholder="Nombre de la comida" />
          <Input label="Descripción" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} placeholder="Descripción" />
          <Input label="Calorías" value={formCalorias} onChange={(e) => setFormCalorias(e.target.value)} type="number" placeholder="0" />
          <Input label="Proteínas (g)" value={formProteinas} onChange={(e) => setFormProteinas(e.target.value)} type="number" placeholder="0" />
          <Input label="Carbohidratos (g)" value={formCarbos} onChange={(e) => setFormCarbos(e.target.value)} type="number" placeholder="0" />
          <Input label="Grasas (g)" value={formGrasas} onChange={(e) => setFormGrasas(e.target.value)} type="number" placeholder="0" />
          <Input label="URL de imagen" type="url" value={formImagen} onChange={(e) => setFormImagen(e.target.value)} placeholder="https://ejemplo.com/imagen.jpg" />
        </div>
      </Modal>
    </div>
  )
}
