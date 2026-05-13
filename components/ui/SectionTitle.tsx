import { motion } from 'framer-motion'
import { fadeInUp } from '@/lib/utils'

interface SectionTitleProps {
  title: string
  subtitle?: string
  centered?: boolean
}

export default function SectionTitle({ title, subtitle, centered = false }: SectionTitleProps) {
  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={fadeInUp}
      className={`mb-12 ${centered ? 'text-center flex flex-col items-center' : ''}`}
    >
      <h2 className="font-['Bebas_Neue'] tracking-wider text-4xl md:text-5xl text-neutral-100 uppercase">
        {title}
      </h2>
      <div className="w-16 h-1 bg-orange-500 mt-2 mb-4" />
      {subtitle && (
        <p className="text-neutral-400 text-lg max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
