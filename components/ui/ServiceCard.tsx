import { motion } from 'framer-motion'
import * as LucideIcons from 'lucide-react'
import type { Servicio } from '@/types'
import { fadeInUp } from '@/lib/utils'

interface ServiceCardProps {
  servicio: Servicio
}

export default function ServiceCard({ servicio }: ServiceCardProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Icon = (LucideIcons as any)[servicio.icon] || LucideIcons.Wrench

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ scale: 1.02, borderColor: '#f97316' }}
      className="bg-[#111111] border border-neutral-800 rounded-2xl p-6 transition-all duration-300 h-full flex flex-col"
    >
      <div className="bg-neutral-900/50 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
        <Icon className="text-orange-500 w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold text-neutral-100 mb-3 uppercase">
        {servicio.titulo}
      </h3>
      <p className="text-neutral-400 leading-relaxed">
        {servicio.descripcion}
      </p>
    </motion.div>
  )
}
