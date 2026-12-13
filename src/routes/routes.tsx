import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router-dom"

const Inicio = lazy(() => import("../pages/Inicio"))
const Experiencias = lazy(() => import("../pages/Experiencias"))
const Educacao = lazy(() => import("../pages/Educacao"))
const Sobre = lazy(() => import("../pages/Sobre"))
const Portfolio = lazy(() => import("../pages/Portfolio"))
const NotFound = lazy(() => import("../pages/NotFound"))

export default function AppRoutes() {
  return (
    <Suspense fallback={<div className="container route-loading" aria-busy="true" />}>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/experiencias" element={<Experiencias />} />
        <Route path="/educacao" element={<Educacao />} />
        <Route path="/academico" element={<Educacao />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}
