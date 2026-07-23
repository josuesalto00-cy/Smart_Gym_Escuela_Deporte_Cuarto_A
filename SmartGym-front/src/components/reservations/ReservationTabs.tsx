import { Dumbbell, Stethoscope, MapPin, Bookmark, Clock } from "lucide-react"
import Tabs from "../ui/Tabs"
import type { TabType } from "../../types/reservation"

interface ReservationTabsProps {
  activeTab: TabType
  onChange: (tab: TabType) => void
  counts?: Partial<Record<TabType, number>>
}

const TABS = [
  { key: "deportivas" as const, label: "Deportivas", icon: <Dumbbell size={16} /> },
  { key: "medicas" as const, label: "Médicas", icon: <Stethoscope size={16} /> },
  { key: "espacios" as const, label: "Espacios Disponibles", icon: <MapPin size={16} /> },
  { key: "lugares" as const, label: "Espacios Reservados", icon: <Bookmark size={16} /> },
  { key: "historial" as const, label: "Historial", icon: <Clock size={16} /> },
]

export default function ReservationTabs({ activeTab, onChange, counts }: ReservationTabsProps) {
  const tabs = TABS.map((tab) => ({
    ...tab,
    count: counts?.[tab.key],
  }))

  return <Tabs tabs={tabs} activeTab={activeTab} onChange={(key) => onChange(key as TabType)} />
}
