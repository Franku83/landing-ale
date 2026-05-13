'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MessageCircle, Search, FileText, CheckCircle } from 'lucide-react'
import { pasos } from '@/lib/data'

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  MessageCircle,
  Search,
  FileText,
  CheckCircle,
}

export default function Proceso() {
  const lineRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(lineRef, { once: true, margin: '-100px' })

  return (
    <section id="proceso" className="bg-[#111111] py-20 overflow-hidden">
      <div className="section-container">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl text-neutral-100 tracking-wider mb-3">
            ¿Cómo <span className="text-orange-500">Funciona?</span>
          </h2>
          <p className="text-neutral-400 text-base max-w-lg mx-auto">
            Un proceso simple, transparente y sin sorpresas
          </p>
          <div className="mx-auto mt-3 w-16 h-1 bg-orange-500 rounded-full" />
        </motion.div>

        {/* Steps */}
        <div className="relative" ref={lineRef}>
          {/* Animated connector line â€” desktop only */}
          <div className="hidden md:block absolute top-12 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px bg-neutral-800 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.4 }}
              style={{ transformOrigin: 'left' }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {pasos.map((paso, i) => {
              const Icon = iconMap[paso.icono] ?? CheckCircle
              return (
                <motion.div
                  key={paso.numero}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center relative"
                >
                  {/* Vertical line â€” mobile only */}
                  {i < pasos.length - 1 && (
                    <div className="md:hidden absolute top-24 left-1/2 -translate-x-px h-8 w-px bg-neutral-800" />
                  )}

                  {/* Icon circle */}
                  <div className="relative mb-5">
                    <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center z-10 relative">
                      <Icon size={22} className="text-white" />
                    </div>
                    <div className="absolute -top-1 -right-2 w-5 h-5 rounded-full bg-[#111111] border-2 border-neutral-700 flex items-center justify-center">
                      <span className="font-['Bebas_Neue'] text-xs text-orange-400 leading-none">
                        {paso.numero}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-['Bebas_Neue'] text-2xl text-neutral-100 tracking-wide mb-2">
                    {paso.titulo}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed max-w-[200px]">
                    {paso.descripcion}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* CTA below */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-14"
        >
          <a
            href="https://wa.me/1234567890?text=Hola!%20Quiero%20empezar%20el%20proceso%20de%20diagn%C3%B3stico."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(249,115,22,0.35)] hover:scale-105"
          >
            <MessageCircle size={18} />
            Comenzar ahora
          </a>
        </motion.div>
      </div>
    </section>
  )
}

