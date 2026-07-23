import { UserCheck } from "lucide-react"
import Button from "./ui/Button"
import styles from "./ProfileRequired.module.css"

interface ProfileRequiredProps {
  onNavigate: () => void
}

export default function ProfileRequired({ onNavigate }: ProfileRequiredProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.icon}>
        <UserCheck size={48} />
      </div>
      <h3 className={styles.title}>Completa tu perfil</h3>
      <p className={styles.description}>
        Necesitamos tus datos personales para mostrar información personalizada en esta sección.
      </p>
      <Button variant="primary" onClick={onNavigate}>
        Completar perfil
      </Button>
    </div>
  )
}
