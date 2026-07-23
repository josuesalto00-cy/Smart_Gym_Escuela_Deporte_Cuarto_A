import { useEffect } from "react"
import { useTopBar } from "../../../contexts/TopBarContext"
import AdminAddCard from "../components/AdminAddCard"
import { MapPin, Dumbbell, ClipboardList, Apple, Salad, UtensilsCrossed } from "lucide-react"
import styles from "./AdminAdd.module.css"

export default function AdminAdd() {
  const { setTitle } = useTopBar()

  useEffect(() => {
    setTitle("Agregar", "Gestiona los recursos del sistema")
  }, [setTitle])

  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        <AdminAddCard
          title="Lugares"
          description="Crear, editar y eliminar espacios del gimnasio"
          icon={<MapPin size={24} />}
          to="/admin/add/places"
        />
        <AdminAddCard
          title="Ejercicios"
          description="Administrar el catálogo de ejercicios disponibles"
          icon={<Dumbbell size={24} />}
          to="/admin/add/exercises"
        />
        <AdminAddCard
          title="Planes de Entreno"
          description="Crear y gestionar planes de entrenamiento"
          icon={<ClipboardList size={24} />}
          to="/admin/add/training-plans"
        />
        <AdminAddCard
          title="Planes de Nutrición"
          description="Crear y gestionar planes alimenticios"
          icon={<Apple size={24} />}
          to="/admin/add/nutrition-plans"
        />
        <AdminAddCard
          title="Comidas"
          description="Administrar el catálogo de alimentos disponibles"
          icon={<Salad size={24} />}
          to="/admin/add/foods"
        />
        <AdminAddCard
          title="Plan de Comidas"
          description="Asignar comidas a planes de alimentación"
          icon={<UtensilsCrossed size={24} />}
          to="/admin/add/meal-plans"
        />
      </div>
    </div>
  )
}
