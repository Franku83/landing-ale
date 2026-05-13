'use client'

import { motion } from 'framer-motion'
import { faqItems } from '@/lib/data'
import AccordionItem from '@/components/ui/AccordionItem'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.pregunta,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.respuesta,
    },
  })),
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-[#111111] py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="section-container-sm">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl text-neutral-100 tracking-wider mb-3">
            Preguntas <span className="text-orange-500">Frecuentes</span>
          </h2>
          <p className="text-neutral-400 text-base max-w-lg mx-auto">
            Todo lo que necesitás saber antes de visitarnos
          </p>
          <div className="mx-auto mt-3 w-16 h-1 bg-orange-500 rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {faqItems.map((item, index) => (
            <AccordionItem
              key={index}
              pregunta={item.pregunta}
              respuesta={item.respuesta}
              index={index}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-10"
        >
          <p className="text-neutral-400 text-sm mb-4">¿No encontrás tu respuesta?</p>
          <a
            href="https://wa.me/1234567890?text=Hola!%20Tengo%20una%20consulta%20sobre%20sus%20servicios."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 text-sm"
          >
            Consultanos directamente
          </a>
        </motion.div>
      </div>
    </section>
  )
}

