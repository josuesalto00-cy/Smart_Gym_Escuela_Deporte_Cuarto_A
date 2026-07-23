import type { ReactNode } from "react"
import styles from "./FormTabs.module.css"

interface FormTab {
  key: string
  label: string
  icon?: ReactNode
}

interface FormTabsProps {
  tabs: FormTab[]
  activeTab: string
  onChange: (key: string) => void
}

export default function FormTabs({ tabs, activeTab, onChange }: FormTabsProps) {
  const activeIndex = tabs.findIndex((t) => t.key === activeTab)

  return (
    <div className={styles.wrapper}>
      <div className={styles.progress}>
        <div className={styles.progressBar} style={{ width: `${((activeIndex + 1) / tabs.length) * 100}%` }} />
      </div>
      <div className={styles.tabList} role="tablist">
        {tabs.map((tab, index) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={activeTab === tab.key}
            className={`${styles.tab} ${activeTab === tab.key ? styles.active : ""}`}
            onClick={() => onChange(tab.key)}
          >
            <span className={styles.stepNumber}>
              {activeIndex > index ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                index + 1
              )}
            </span>
            <span className={styles.tabLabel}>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
