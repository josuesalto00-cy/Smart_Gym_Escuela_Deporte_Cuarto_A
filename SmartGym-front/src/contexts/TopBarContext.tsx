import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

interface TopBarContextType {
  title: string
  subtitle: string
  setTitle: (title: string, subtitle?: string) => void
}

const TopBarContext = createContext<TopBarContextType>({
  title: "",
  subtitle: "",
  setTitle: () => {},
})

export function TopBarProvider({ children }: { children: ReactNode }) {
  const [title, setTitleState] = useState("")
  const [subtitle, setSubtitleState] = useState("")

  const setTitle = useCallback((newTitle: string, newSubtitle?: string) => {
    setTitleState(newTitle)
    setSubtitleState(newSubtitle || "")
  }, [])

  return (
    <TopBarContext.Provider value={{ title, subtitle, setTitle }}>
      {children}
    </TopBarContext.Provider>
  )
}

export function useTopBar() {
  return useContext(TopBarContext)
}