import type { ReactNode } from "react"
import { useLocation } from "react-router-dom"
import SiteHeader from "../components/SiteHeader"
import SiteFooter from "../components/SiteFooter"
import PageNavigator from "../components/PageNavigator"

export default function MainLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  return (
    <><SiteHeader key={`header-${pathname}`} />{children}<PageNavigator /><SiteFooter /></>
  )
}
