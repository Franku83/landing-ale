import Hero from '@/components/sections/Hero'
import Servicios from '@/components/sections/Servicios'
import SobreMi from '@/components/sections/SobreMi'
import Proceso from '@/components/sections/Proceso'
import Galeria from '@/components/sections/Galeria'
import Testimonios from '@/components/sections/Testimonios'
import Precios from '@/components/sections/Precios'
import FAQ from '@/components/sections/FAQ'
import Contacto from '@/components/sections/Contacto'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Servicios />
      <SobreMi />
      <Proceso />
      <Galeria />
      <Testimonios />
      <Precios />
      <FAQ />
      <Contacto />
      <Footer />
    </main>
  )
}
