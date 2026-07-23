import { useId } from "react"
import style from "./Input.module.css"

interface InputProps {
  type?: string
  label: string
  placeholder?: string
  value?: string
  name?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
  required?: boolean
  feedback?: string
  feedbackType?: "error" | "success" | ""
}

export default function Input({ type = "text", label, placeholder, value, name, onChange, disabled, required, feedback, feedbackType = "" }: InputProps) {
  const id = useId()

  return (
    <div className={style.inputContainer}>
      <label className={style.label} htmlFor={id}>{label}:</label>
      <input
        className={style.input}
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
      />
      {feedback && (
        <span className={`${style.feedback} ${style[feedbackType]}`}>
          {feedback}
        </span>
      )}
    </div>
  )
}
