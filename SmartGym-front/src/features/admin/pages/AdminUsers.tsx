import { useState } from "react"
import { useEffect } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import { useUserManagement } from "../hooks/useUserManagement"
import { ROLE_LABELS, ROLE_BADGE_VARIANT } from "../types/admin.types"
import SearchBar from "../../../components/ui/SearchBar"
import Select from "../../../components/ui/Select"
import Badge from "../../../components/ui/Badge"
import Button from "../../../components/ui/Button"
import Modal from "../../../components/ui/Modal"
import Input from "../../../components/ui/Input"
import PasswordInput from "../../../components/ui/PasswordInput"
import { Pencil, ToggleLeft, ToggleRight, RefreshCw, UserPlus } from "lucide-react"
import styles from "./AdminUsers.module.css"
import type { AdminRole } from "../types/admin.types"

const ROLE_OPTIONS = [
  { value: "", label: "Todos los roles" },
  { value: "ADMINISTRADOR", label: "Administrador" },
  { value: "USUARIO", label: "Usuario" },
  { value: "ENTRENADOR", label: "Entrenador" },
  { value: "MEDICO", label: "Médico" },
]

const ADD_ROLE_OPTIONS = [
  { value: "ADMINISTRADOR", label: "Administrador" },
  { value: "USUARIO", label: "Usuario" },
  { value: "ENTRENADOR", label: "Entrenador" },
  { value: "MEDICO", label: "Médico" },
]

export default function AdminUsers() {
  const { setTitle } = useTopBar()
  const {
    users, allUsers, loading, search, setSearch, roleFilter, setRoleFilter,
    addUser, updateUser, toggleEstado, refresh,
  } = useUserManagement()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<number | null>(null)
  const [formCorreo, setFormCorreo] = useState("")
  const [formNick, setFormNick] = useState("")
  const [formContrasena, setFormContrasena] = useState("")
  const [formRoles, setFormRoles] = useState<string[]>(["USUARIO"])
  const [formImagen, setFormImagen] = useState("")
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setTitle("Gestión de usuarios", `${allUsers.length} usuarios registrados`)
  }, [setTitle, allUsers.length])

  const toggleFormRole = (role: string) => {
    setFormRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    )
  }

  const openEdit = (id: number) => {
    const user = allUsers.find((u) => u.id === id)
    if (!user) return
    setEditingUser(id)
    setFormCorreo(user.correo)
    setFormNick(user.nickName)
    setFormRoles(user.roles.length > 0 ? [...user.roles] : ["USUARIO"])
    setFormImagen(user.imagen)
    setModalOpen(true)
  }

  const openAdd = () => {
    setEditingUser(null)
    setFormCorreo("")
    setFormNick("")
    setFormContrasena("Temp1234!")
    setFormRoles(["USUARIO"])
    setFormImagen("")
    setModalOpen(true)
  }

  const handleSave = async () => {
    if (!formCorreo || !formNick || formRoles.length === 0) return
    if (!editingUser && !formContrasena) return
    setSaving(true)
    try {
      if (editingUser) {
        await updateUser(editingUser, {
          correo: formCorreo,
          nickName: formNick,
          roles: formRoles as AdminRole[],
          imagen: formImagen,
        })
      } else {
        await addUser({
          correo: formCorreo,
          nickName: formNick,
          roles: formRoles as AdminRole[],
          contrasena: formContrasena,
        })
      }
      setModalOpen(false)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarLeft}>
          <SearchBar value={search} onChange={setSearch} placeholder="Buscar por nombre o correo..." />
          <Select label="" value={roleFilter} onChange={(v) => setRoleFilter(v as AdminRole | "")} options={ROLE_OPTIONS} />
        </div>
        <div className={styles.toolbarRight}>
          <Button icon={<RefreshCw size={16} />} variant="ghost" onClick={refresh}>
            Actualizar
          </Button>
          <Button icon={<UserPlus size={16} />} onClick={openAdd}>
            Agregar usuario
          </Button>
        </div>
      </div>

      {loading ? (
        <div className={styles.empty}>Cargando usuarios...</div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Usuario</th>
                <th className={styles.th}>Correo</th>
                <th className={styles.th}>Rol</th>
                <th className={styles.th}>Estado</th>
                <th className={styles.th}>Registro</th>
                <th className={`${styles.th} ${styles.thRight}`}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className={styles.tr}>
                <td className={styles.td}>
                  <div className={styles.userCell}>
                    {user.imagen ? (
                      <img src={user.imagen} alt="" className={styles.userAvatar} />
                    ) : (
                      <div className={styles.userAvatarFallback}>
                        {user.nickName.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <span className={styles.userName}>{user.nickName}</span>
                  </div>
                </td>
                  <td className={styles.td}>{user.correo}</td>
                  <td className={styles.td}>
                    <div className={styles.roleDots}>
                      {user.roles.map((role) => (
                        <span
                          key={role}
                          className={`${styles.roleDot} ${styles[`roleDot_${ROLE_BADGE_VARIANT[role]}`]}`}
                          title={ROLE_LABELS[role]}
                        />
                      ))}
                    </div>
                  </td>
                  <td className={styles.td}>
                    <Badge variant={user.estado === "activo" ? "success" : "neutral"} size="sm" dot>
                      {user.estado === "activo" ? "Activo" : "Inactivo"}
                    </Badge>
                  </td>
                  <td className={styles.td}>{user.fechaRegistro}</td>
                  <td className={styles.tdActions}>
                    <button className={styles.actionBtn} onClick={() => toggleEstado(user.id)} title="Cambiar estado">
                      {user.estado === "activo" ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                    </button>
                    <button className={styles.actionBtn} onClick={() => openEdit(user.id)} title="Editar">
                      <Pencil size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && (
            <div className={styles.empty}>No se encontraron usuarios</div>
          )}
        </div>
      )}

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingUser ? "Editar usuario" : "Agregar usuario"}
        footer={
          <div className={styles.modalFooter}>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button loading={saving} onClick={handleSave}>{editingUser ? "Guardar cambios" : "Crear usuario"}</Button>
          </div>
        }
      >
        <div className={styles.form}>
          <Input label="Correo" value={formCorreo} onChange={(e) => setFormCorreo(e.target.value)} placeholder="correo@ejemplo.com" />
          <Input label="Nickname" value={formNick} onChange={(e) => setFormNick(e.target.value)} placeholder="Nombre de usuario" />
          {!editingUser && (
            <PasswordInput label="Contraseña" value={formContrasena} onChange={(e) => setFormContrasena(e.target.value)} placeholder="Contraseña del usuario" />
          )}
          <Input label="Imagen URL" value={formImagen} onChange={(e) => setFormImagen(e.target.value)} placeholder="URL de imagen (opcional)" />
          <div className={styles.formField}>
            <label className={styles.formLabel}>Roles</label>
            <div className={styles.roleCheckboxes}>
              {ADD_ROLE_OPTIONS.map((opt) => (
                <label key={opt.value} className={`${styles.roleCheckbox} ${formRoles.includes(opt.value) ? styles.roleCheckboxActive : ""}`}>
                  <input
                    type="checkbox"
                    checked={formRoles.includes(opt.value)}
                    onChange={() => toggleFormRole(opt.value)}
                    className={styles.roleCheckboxInput}
                  />
                  <span className={`${styles.roleDotSmall} ${styles[`roleDot_${ROLE_BADGE_VARIANT[opt.value as AdminRole]}`]}`} />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}
