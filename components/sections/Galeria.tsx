'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { galeriaItems } from '@/lib/data'
import type { GaleriaItem } from '@/types'

const categorias = ['Todos', 'Tuning', 'Diagnóstico', 'Mecánica'] as const
type Categoria = typeof categorias[number]

export default function Galeria() {
  const [activeCategory, setActiveCategory] = useState<Categoria>('Todos')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filtered = activeCategory === 'Todos'
    ? galeriaItems
    : galeriaItems.filter((item) => item.categoria === activeCategory)

  const slides = filtered.map((item) => ({
    src: `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><defs><linearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'><stop offset='0%25' stop-color='%23f97316'/><stop offset='100%25' stop-color='%230a0a0a'/></linearGradient></defs><rect width='800' height='600' fill='url(%23g)'/><text x='400' y='280' font-family='Arial' font-size='32' font-weight='bold' fill='white' text-anchor='middle'>${encodeURIComponent(item.titulo)}</text><text x='400' y='330' font-family='Arial' font-size='18' fill='rgba(255,255,255,0.7)' text-anchor='middle'>${encodeURIComponent(item.descripcion)}</text></svg>`,
    title: item.titulo,
    description: item.descripcion,
  }))

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  return (
    <section id="galeria" className="bg-[#0a0a0a] py-20">
      <div className="section-container">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl text-neutral-100 tracking-wider mb-3">
            Nuestro <span className="text-orange-500">Trabajo</span>
          </h2>
          <p className="text-neutral-400 text-base max-w-lg mx-auto">
            Casos reales, resultados reales
          </p>
          <div className="mx-auto mt-3 w-16 h-1 bg-orange-500 rounded-full" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.3)]'
                  : 'bg-[#111111] border border-neutral-800 text-neutral-400 hover:border-orange-500 hover:text-orange-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <GaleriaCard
                key={item.id}
                item={item}
                index={index}
                onClick={() => openLightbox(index)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={lightboxIndex}
        slides={slides}
        styles={{
          container: { backgroundColor: 'rgba(0,0,0,0.95)' },
        }}
      />
    </section>
  )
}

function GaleriaCard({
  item,
  index,
  onClick,
}: {
  item: GaleriaItem
  index: number
  onClick: () => void
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/3]"
      onClick={onClick}
    >
      {/* Gradient background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-500 group-hover:scale-110`}
      />

      {/* Pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Category badge */}
      <div className="absolute top-3 left-3 z-10">
        <span className="bg-black/60 backdrop-blur-sm text-orange-400 text-xs font-medium px-3 py-1 rounded-full border border-orange-500/30">
          {item.categoria}
        </span>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-end p-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <h3 className="font-['Bebas_Neue'] text-xl text-white tracking-wide">{item.titulo}</h3>
          <p className="text-neutral-300 text-sm">{item.descripcion}</p>
        </motion.div>
      </div>

      {/* Zoom icon */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <div className="w-12 h-12 rounded-full bg-orange-500/80 backdrop-blur-sm flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="11" y1="8" x2="11" y2="14" />
            <line x1="8" y1="11" x2="14" y2="11" />
          </svg>
        </div>
      </div>
    </motion.div>
  )
}

