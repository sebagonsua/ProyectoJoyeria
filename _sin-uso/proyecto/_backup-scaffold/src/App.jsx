import Header from './components/Header'
import Hero from './components/Hero'
import ProductSection from './components/ProductSection'
import About from './components/About'
import Footer from './components/Footer'
import { products } from './data/products'

function porCategoria(categoria) {
  return products.filter((p) => p.categoria === categoria)
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProductSection
          id="plata"
          eyebrow="Plata 925 certificada"
          titulo="Esclavas, cadenas y anillos"
          productos={porCategoria('Plata')}
        />
        <ProductSection
          id="cuchillos"
          eyebrow="Forjados a mano"
          titulo="Cuchillos artesanales"
          productos={porCategoria('Cuchillos')}
        />
        <ProductSection
          id="mates"
          eyebrow="Alpaca y cuero"
          titulo="Mates de autor"
          productos={porCategoria('Mates')}
        />
        <About />
      </main>
      <Footer />
    </>
  )
}
