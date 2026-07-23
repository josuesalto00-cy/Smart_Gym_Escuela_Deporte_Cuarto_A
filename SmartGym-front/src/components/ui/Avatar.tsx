import { useState } from "react"
import styles from "./Avatar.module.css"

interface AvatarProps {
  src?: string
  name: string
  size?: "xs" | "sm" | "md" | "lg"
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  return name.slice(0, 2).toUpperCase()
}

export default function Avatar({ src, name, size = "md" }: AvatarProps) {
  const [imgError, setImgError] = useState(false)
  const showImage = src && !imgError

  return (
    <div className={`${styles.avatar} ${styles[size]}`}>
      {showImage ? (
        <img src={src} alt={name} className={styles.img} onError={() => setImgError(true)} />
      ) : (
        <span className={styles.initials}>{getInitials(name)}</span>
      )}
    </div>
  )
}
