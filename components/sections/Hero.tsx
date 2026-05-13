'use client'

import { type Variants, motion } from 'framer-motion'
import { MessageCircle, Phone, ChevronDown } from 'lucide-react'
import { whatsappLink } from '@/lib/utils'
import { TELEFONO, WHATSAPP_NUMBER } from '@/lib/data'

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-950/30 via-transparent to-[#0a0a0a]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-orange-500/5 blur-[120px] pointer-events-none" />
      </div>

      {/* Animated grid lines */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#f97316 1px, transparent 1px), linear-gradient(90deg, #f97316 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content â€” centrado verticalmente, sin el stats strip */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 section-container-sm text-center pb-32"
      >
        {/* Badge */}
        <motion.div variants={item} className="inline-flex items-center gap-2 mb-8">
          <span className="h-px w-8 bg-orange-500" />
          <span className="text-orange-400 text-sm font-medium uppercase tracking-widest">
            Especialistas en Tuning & Diagnóstico
          </span>
          <span className="h-px w-8 bg-orange-500" />
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={item}
          className="font-['Bebas_Neue'] text-7xl sm:text-8xl md:text-[9rem] leading-none tracking-wider text-neutral-100 mb-6"
          style={{ textShadow: '0 0 60px rgba(249,115,22,0.15)' }}
        >
          AUTO
          <span className="text-orange-500">TUNE</span>
          <br />
          PRO
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="text-neutral-400 text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Tuning profesional & diagnóstico de precisión.{' '}
          <span className="text-orange-400 font-medium">+15 años</span> transformando vehículos.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.4)] hover:scale-105 text-base"
          >
            <MessageCircle size={20} />
            Cotizar por WhatsApp
          </a>
          <a
            href={`tel:${WHATSAPP_NUMBER}`}
            className="flex items-center gap-3 border border-neutral-700 hover:border-orange-500 text-neutral-100 hover:text-orange-400 font-semibold px-8 py-4 rounded-full transition-all duration-300 text-base"
          >
            <Phone size={20} />
            {TELEFONO}
          </a>
        </motion.div>
      </motion.div>

      {/* Stats strip â€” anclado al fondo del hero, completamente separado de los CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-16 left-0 right-0 z-10"
      >
        <div className="section-container-sm">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12 border-t border-neutral-800/60 pt-6">
            {[
              { valor: '+500', label: 'Autos atendidos' },
              { valor: '+15', label: 'Años de experiencia' },
              { valor: '100%', label: 'Garantía en trabajos' },
              { valor: '4.9★', label: 'Google Reviews' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-['Bebas_Neue'] text-3xl text-orange-500">{stat.valor}</div>
                <div className="text-neutral-500 text-xs uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-5 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown className="text-neutral-700" size={22} />
      </motion.div>
    </section>
  )
}

