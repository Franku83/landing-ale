'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface AccordionItemProps {
  pregunta: string
  respuesta: string
  index: number
}

export default function AccordionItem({ pregunta, respuesta, index }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border-b border-neutral-800">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full py-6 text-left group"
      >
        <span
          className={`text-base md:text-lg font-medium transition-colors ${
            isOpen ? 'text-orange-500' : 'text-neutral-100'
          }`}
        >
          <span className="text-neutral-600 mr-4 font-mono text-sm">0{index + 1}</span>
          {pregunta}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className={`flex-shrink-0 ml-4 ${isOpen ? 'text-orange-500' : 'text-neutral-500 group-hover:text-neutral-300'}`}
        >
          <ChevronDown size={22} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-neutral-400 leading-relaxed pl-10 pr-4 text-sm md:text-base">
              {respuesta}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
