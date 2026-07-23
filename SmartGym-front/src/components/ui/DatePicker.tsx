import { useId } from "react"
import styles from "./DatePicker.module.css"

interface DatePickerProps {
  label: string
  value?: string
  name?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
  required?: boolean
  min?: string
  max?: string
  feedback?: string
  feedbackType?: "error" | "success" | ""
}

export default function DatePicker({
  label,
  value,
  name,
  onChange,
  disabled,
  required,
  min,
  max,
  feedback,
  feedbackType = "",
}: DatePickerProps) {
  const id = useId()

  return (
    <div className={styles.container}>
      <label className={styles.label} htmlFor={id}>
        {label}{required && <span className={styles.required}>*</span>}:
      </label>
      <input
        className={styles.input}
        id={id}
        type="date"
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        min={min}
        max={max}
      />
      {feedback && (
        <span className={`${styles.feedback} ${styles[feedbackType]}`}>
          {feedback}
        </span>
      )}
    </div>
  )
}
