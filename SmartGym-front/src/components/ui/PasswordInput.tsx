import { useState, useId } from "react"
import { Eye, EyeOff } from "lucide-react"
import style from "./PasswordInput.module.css"

interface PasswordInputProps {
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

export default function PasswordInput({ label, placeholder, value, name, onChange, disabled, required, feedback, feedbackType = "" }: PasswordInputProps) {
  const [visible, setVisible] = useState(false)
  const id = useId()

  return (
    <div className={style.inputContainer}>
      <label className={style.label} htmlFor={id}>{label}:</label>
      <div className={style.inputWrapper}>
        <input
          className={style.input}
          id={id}
          type={visible ? "text" : "password"}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          required={required}
        />
        <button
          type="button"
          className={style.toggleBtn}
          onClick={() => setVisible((v) => !v)}
          tabIndex={-1}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {feedback && (
        <span className={`${style.feedback} ${style[feedbackType]}`}>
          {feedback}
        </span>
      )}
    </div>
  )
}
