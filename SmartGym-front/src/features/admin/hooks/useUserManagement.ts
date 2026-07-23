import { useState, useCallback, useEffect } from "react"
import { adminService } from "../../../services/adminService"
import type { AdminUser, AdminRole } from "../types/admin.types"

const ROLE_IDS: Record<AdminRole, number> = {
  ADMINISTRADOR: 1,
  USUARIO: 2,
  ENTRENADOR: 3,
  MEDICO: 4,
}

export function useUserManagement() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [roleFilter, setRoleFilter] = useState<AdminRole | "">("")

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    const { data } = await adminService.getUsuarios()
    setUsers(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const filtered = users.filter((u) => {
    const matchesSearch = !search ||
      u.nickName.toLowerCase().includes(search.toLowerCase()) ||
      u.correo.toLowerCase().includes(search.toLowerCase())
    const matchesRole = !roleFilter || u.roles.includes(roleFilter as AdminRole)
    return matchesSearch && matchesRole
  })

  const addUser = useCallback(async (user: { correo: string; nickName: string; roles: AdminRole[]; contrasena: string }) => {
    const rolId = ROLE_IDS[user.roles[0]] || 5
    const { data } = await adminService.registerUsuario(user.correo, user.nickName, user.contrasena, rolId)
    const userId: number = data.id ?? Date.now()
    if (user.roles.length > 1) {
      const rolesIds = user.roles.map((r) => ROLE_IDS[r] || 2)
      await adminService.updateRoles(userId, rolesIds)
    }
    const newUser: AdminUser = {
      id: userId,
      correo: user.correo,
      nickName: user.nickName,
      roles: user.roles,
      estado: "activo",
      imagen: "",
      fechaRegistro: new Date().toISOString().slice(0, 10),
    }
    setUsers((prev) => [...prev, newUser])
  }, [])

  const updateUser = useCallback(async (id: number, data: Partial<AdminUser>) => {
    await adminService.updateUsuario(id, data)
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...data } : u)))
  }, [])

  const toggleEstado = useCallback(async (id: number) => {
    await adminService.deleteUsuario(id)
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, estado: u.estado === "activo" ? "inactivo" : "activo" } : u
      )
    )
  }, [])

  return {
    users: filtered,
    allUsers: users,
    loading,
    search,
    setSearch,
    roleFilter,
    setRoleFilter,
    addUser,
    updateUser,
    toggleEstado,
    refresh: fetchUsers,
  }
}
