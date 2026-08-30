import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const Home = lazy(() => import('./pages/Home'))
const Productos = lazy(() => import('./pages/Productos'))
const Nosotros = lazy(() => import('./pages/Nosotros'))
const Contacto = lazy(() => import('./pages/Contacto'))
const NoEncontrada = lazy(() => import('./pages/NoEncontrada'))

const CARGANDO = (
  <div className="pagina-cargando" role="status" aria-label="Cargando">
    <span />
  </div>
)

export default function App() {
  return (
    <>
      <a className="salto" href="#contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Suspense fallback={CARGANDO}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="*" element={<NoEncontrada />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Analytics />
    </>
  )
}
