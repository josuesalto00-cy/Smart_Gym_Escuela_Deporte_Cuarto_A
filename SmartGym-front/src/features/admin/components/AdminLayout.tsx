import { Outlet } from "react-router-dom"
import { TopBarProvider, useTopBar } from "../../../contexts/TopBarContext"
import AdminSidebar from "./AdminSidebar"
import AdminBottomNav from "./AdminBottomNav"
import UserAvatar from "../../../components/UserAvatar"
import styles from "./AdminLayout.module.css"

function AdminTopBar() {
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

export default function AdminLayout() {
  return (
    <TopBarProvider>
      <div className={styles.layout}>
        <AdminSidebar />
        <main className={styles.layoutMain}>
          <AdminTopBar />
          <Outlet />
        </main>
        <AdminBottomNav />
      </div>
    </TopBarProvider>
  )
}
