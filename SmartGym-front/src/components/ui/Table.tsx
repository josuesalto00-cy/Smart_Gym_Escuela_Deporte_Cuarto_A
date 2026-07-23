import type { ReactNode } from "react"
import styles from "./Table.module.css"

interface Column {
  key: string
  label: string
  align?: "left" | "center" | "right"
  width?: string
}

interface TableProps {
  columns: Column[]
  children: ReactNode
}

export default function Table({ columns, children }: TableProps) {
  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead className={styles.thead}>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`${styles.th} ${col.align === "center" ? styles.thCenter : ""} ${col.align === "right" ? styles.thRight : ""}`}
                style={col.width ? { width: col.width } : undefined}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={styles.tbody}>{children}</tbody>
      </table>
    </div>
  )
}
