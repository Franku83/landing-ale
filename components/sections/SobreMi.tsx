'use client'

import { motion } from 'framer-motion'
import { Wrench } from 'lucide-react'
import { marcas } from '@/lib/data'
import StatBadge from '@/components/ui/StatBadge'
import SectionTitle from '@/components/ui/SectionTitle'
import { fadeInUp } from '@/lib/utils'

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="bg-[#0a0a0a] py-24">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-orange-900/40 to-neutral-900 rounded-2xl h-96 flex items-center justify-center border border-neutral-800 shadow-2xl relative overflow-hidden">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Wrench
                  size={120}
                  className="text-orange-500 relative z-10 drop-shadow-[0_0_20px_rgba(249,115,22,0.5)]"
                />
              </motion.div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl -z-10" />
          </motion.div>

          {/* Content */}
          <div className="flex flex-col">
            <SectionTitle title="Sobre Nosotros" />
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <p className="text-neutral-400 text-lg leading-relaxed mb-8">
                Con más de 15 años de experiencia en el mundo del automovilismo y la mecánica de
                alta precisión, en AutoTune Pro nos dedicamos a llevar tu vehículo al siguiente
                nivel. No solo reparamos autos, optimizamos experiencias de conducción utilizando
                tecnología de diagnóstico de última generación.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                <StatBadge valor="+15" label="Años" />
                <StatBadge valor="+500" label="Autos" />
                <StatBadge valor="Cert." label="Expertos" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-neutral-500 uppercase tracking-widest mb-4">
                  Especialistas en Marcas:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {marcas.map((marca) => (
                    <span
                      key={marca}
                      className="bg-[#1a1a1a] px-3 py-1.5 rounded border border-neutral-800 text-sm text-neutral-400 hover:text-orange-500 hover:border-orange-500/30 transition-colors"
                    >
                      {marca}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

