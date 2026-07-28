import { Outlet } from 'react-router-dom'
import SiteNav from './SiteNav'
import SiteFooter from './SiteFooter'
import './Layout.css'

export default function Layout() {
  return (
    <div className="layout">
      <SiteNav />
      <main className="layout__main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
