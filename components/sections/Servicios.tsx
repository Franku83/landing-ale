'use client'

import { motion } from 'framer-motion'
import { servicios } from '@/lib/data'
import ServiceCard from '@/components/ui/ServiceCard'
import SectionTitle from '@/components/ui/SectionTitle'
import { stagger } from '@/lib/utils'

export default function Servicios() {
  return (
    <section id="servicios" className="bg-[#111111] py-24">
      <div className="section-container">
        <SectionTitle
          title="Nuestros Servicios"
          subtitle="Soluciones completas para optimizar, diagnosticar y mantener tu vehículo con los más altos estándares tecnológicos."
        />
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {servicios.map((servicio) => (
            <ServiceCard key={servicio.id} servicio={servicio} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

