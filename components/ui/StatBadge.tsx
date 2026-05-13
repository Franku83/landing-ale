import { motion } from 'framer-motion'

interface StatBadgeProps {
  valor: string
  label: string
}

export default function StatBadge({ valor, label }: StatBadgeProps) {
  return (
    <motion.div
      whileHover={{ y: -5, boxShadow: '0 0 20px rgba(249, 115, 22, 0.2)' }}
      className="bg-[#111111] border border-neutral-800 rounded-xl p-4 transition-all duration-300"
    >
      <div className="text-3xl font-bold text-orange-500 mb-1">
        {valor}
      </div>
      <div className="text-sm text-neutral-400 uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  )
}
