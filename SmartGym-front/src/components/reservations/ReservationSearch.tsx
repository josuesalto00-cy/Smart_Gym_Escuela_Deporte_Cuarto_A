import SearchBar from "../ui/SearchBar"

interface ReservationSearchProps {
  value: string
  onChange: (value: string) => void
}

export default function ReservationSearch({ value, onChange }: ReservationSearchProps) {
  return (
    <SearchBar
      value={value}
      onChange={onChange}
      placeholder="Buscar por profesional, espacio o tipo..."
      onClear={() => onChange("")}
    />
  )
}
