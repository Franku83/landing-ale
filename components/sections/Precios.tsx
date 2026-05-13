'use client'

import { motion } from 'framer-motion'
import { precios } from '@/lib/data'
import PricingCard from '@/components/ui/PricingCard'
import SectionTitle from '@/components/ui/SectionTitle'

export default function Precios() {
  return (
    <section id="precios" className="bg-[#0a0a0a] py-24">
      <div className="section-container">
        <SectionTitle
          title="Planes & Precios"
          centered
          subtitle="Inversiones transparentes para el rendimiento de tu motor. Elige el plan que mejor se adapte a tus necesidades."
        />
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={{ animate: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-3 gap-8 mb-16 items-center"
        >
          {precios.map((precio) => (
            <motion.div
              key={precio.id}
              variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
            >
              <PricingCard precio={precio} />
            </motion.div>
          ))}
        </motion.div>
        <p className="text-neutral-500 text-center text-sm">
          * Precios referenciales. Sujetos a cambios según modelo y complejidad del vehículo.{' '}
          <br />
          Contáctanos para una{' '}
          <span className="text-orange-500 font-bold">cotización personalizada gratis</span>.
        </p>
      </div>
    </section>
  )
}

