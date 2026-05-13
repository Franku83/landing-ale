'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { WHATSAPP_NUMBER } from '@/lib/data'

export default function WhatsAppFAB() {
  const handleClick = () => {
    const message = encodeURIComponent(
      'Hola! Me gustaría agendar un diagnóstico para mi vehículo.'
    )
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank')
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-neutral-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-neutral-800 pointer-events-none">
        ESCRÍBENOS
      </div>
      <motion.button
        onClick={handleClick}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        className="bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[0_4px_15px_rgba(37,211,102,0.4)] hover:shadow-[0_4px_20px_rgba(37,211,102,0.6)] transition-shadow"
      >
        <MessageCircle size={28} />
      </motion.button>
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping -z-10" />
    </div>
  )
}
