import { useId } from "react"
import styles from "./TextArea.module.css"

interface TextAreaProps {
  label: string
  placeholder?: string
  value?: string
  name?: string
  rows?: number
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  disabled?: boolean
  required?: boolean
  feedback?: string
  feedbackType?: "error" | "success" | ""
}

export default function TextArea({
  label,
  placeholder,
  value,
  name,
  rows = 4,
  onChange,
  disabled,
  required,
  feedback,
  feedbackType = "",
}: TextAreaProps) {
  const id = useId()

  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor={id}>
        {label}{required && <span className={styles.required}>*</span>}:
      </label>
      <textarea
        className={styles.textarea}
        id={id}
        name={name}
        placeholder={placeholder}
        value={value}
        rows={rows}
        onChange={onChange}
        disabled={disabled}
        required={required}
      />
      {feedback && (
        <span className={`${styles.feedback} ${styles[feedbackType]}`}>
          {feedback}
        </span>
      )}
    </div>
  )
}
