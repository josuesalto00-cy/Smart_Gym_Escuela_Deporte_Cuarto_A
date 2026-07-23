import styles from "./LoadingPage.module.css"
import { APP_NAME } from "../config"

interface LoadingPageProps {
  status: "validating" | "valid" | "invalid"
}

export default function LoadingPage({ status }: LoadingPageProps) {
  return (
    <>
      {status === "valid" && <div className={styles.growOverlay} />}

      <div className={styles.loadingPage}>
        <div className={`${styles.heart} ${status === "invalid" ? styles.heartInvalid : ""}`} />
        <span className={styles.brand}>{APP_NAME}</span>
        {status === "validating" && (
          <span className={styles.tagline}>Validando sesión...</span>
        )}
      </div>
    </>
  )
}
