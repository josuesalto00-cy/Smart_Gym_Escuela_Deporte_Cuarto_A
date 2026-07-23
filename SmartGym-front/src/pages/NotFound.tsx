import { Link } from "react-router-dom"
import { APP_NAME, APP_LOGO_URL } from "../config"
import styles from "./NotFound.module.css"

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <img src={APP_LOGO_URL} alt={APP_NAME} className={styles.logo} />
        <div className={styles.brand}>{APP_NAME}</div>
        <div className={styles.code}>404</div>
        <h1 className={styles.title}>Página no encontrada</h1>
        <p className={styles.text}>
          La ruta que buscas no existe o ha sido movida.
          <br />
          Verifica la URL o vuelve al inicio.
        </p>
        <Link to="/" className={styles.button}>Volver al inicio</Link>
      </div>
    </div>
  )
}
