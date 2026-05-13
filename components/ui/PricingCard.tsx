'use client'

import { CheckCircle } from 'lucide-react'
import type { PrecioItem } from '@/types'
import { whatsappLink } from '@/lib/utils'

interface PricingCardProps {
  precio: PrecioItem
}

export default function PricingCard({ precio }: PricingCardProps) {
  const handleClick = () => {
    window.open(whatsappLink({ servicio: precio.nombre }), '_blank')
  }

  return (
    <div
      className={`relative rounded-2xl p-8 flex flex-col h-full transition-all duration-300 ${
        precio.popular
          ? 'bg-[#1a1a1a] border-2 border-orange-500 shadow-[0_0_30px_rgba(249,115,22,0.1)] scale-105 z-10'
          : 'bg-[#111111] border border-neutral-800'
      }`}
    >
      {precio.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
          Más Popular
        </div>
      )}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-neutral-100 uppercase mb-2">{precio.nombre}</h3>
        <p className="text-neutral-400 text-sm">{precio.descripcion}</p>
      </div>
      <div className="mb-8">
        <span className="font-['Bebas_Neue'] text-6xl text-orange-500 tracking-tight">
          {precio.precio}
        </span>
      </div>
      <ul className="space-y-4 mb-10 flex-grow">
        {precio.incluye.map((item, index) => (
          <li key={index} className="flex items-start gap-3 text-neutral-300 text-sm">
            <CheckCircle className="text-orange-500 w-5 h-5 shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <button
        onClick={handleClick}
        className={`w-full py-4 rounded-xl font-bold uppercase tracking-wider transition-all duration-300 ${
          precio.popular
            ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg'
            : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-100 border border-neutral-700'
        }`}
      >
        Reservar por WhatsApp
      </button>
    </div>
  )
}
