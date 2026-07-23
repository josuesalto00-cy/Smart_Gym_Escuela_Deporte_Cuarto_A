import { Outlet } from "react-router-dom"
import { TopBarProvider, useTopBar } from "../contexts/TopBarContext"
import Sidebar from "./Sidebar"
import BottomNav from "./BottomNav"
import UserAvatar from "./UserAvatar"
import styles from "./Layout.module.css"

function TopBar() {
  const { title, subtitle } = useTopBar()

  return (
    <div className={styles.topBar}>
      <div className={styles.topBarLeft}>
        {title && <h1 className={styles.topBarTitle}>{title}</h1>}
        {subtitle && <p className={styles.topBarSubtitle}>{subtitle}</p>}
      </div>
      <div className={styles.topBarRight}>
        <UserAvatar />
      </div>
    </div>
  )
}

export default function Layout() {
  return (
    <TopBarProvider>
      <div className={styles.layout}>
        <Sidebar />

        <main className={styles.layoutMain}>
          <TopBar />
          <Outlet />
        </main>

        <BottomNav />
      </div>
    </TopBarProvider>
  )
}