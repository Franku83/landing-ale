'use client'

import { useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { testimonios } from '@/lib/data'

export default function Testimonios() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    breakpoints: {
      '(min-width: 768px)': { slidesToScroll: 1 },
    },
  })

  const autoplayTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  const startAutoplay = useCallback(() => {
    if (autoplayTimer.current) clearInterval(autoplayTimer.current)
    autoplayTimer.current = setInterval(() => {
      emblaApi?.scrollNext()
    }, 4000)
  }, [emblaApi])

  const stopAutoplay = useCallback(() => {
    if (autoplayTimer.current) clearInterval(autoplayTimer.current)
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    startAutoplay()
    return () => stopAutoplay()
  }, [emblaApi, startAutoplay, stopAutoplay])

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev()
    startAutoplay()
  }, [emblaApi, startAutoplay])

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext()
    startAutoplay()
  }, [emblaApi, startAutoplay])

  return (
    <section id="testimonios" className="bg-[#111111] py-20">
      <div className="section-container">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl text-neutral-100 tracking-wider mb-3">
            Lo Que Dicen <span className="text-orange-500">Nuestros Clientes</span>
          </h2>
          <p className="text-neutral-400 text-base max-w-lg mx-auto">
            +500 clientes satisfechos respaldan nuestro trabajo
          </p>
          <div className="mx-auto mt-3 w-16 h-1 bg-orange-500 rounded-full" />
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          onMouseEnter={stopAutoplay}
          onMouseLeave={startAutoplay}
          className="relative"
        >
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {testimonios.map((t) => (
                <div
                  key={t.id}
                  className="flex-none w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div className="bg-[#0a0a0a] border border-neutral-800 rounded-2xl p-6 h-full flex flex-col gap-4 hover:border-orange-500/40 transition-colors duration-300">
                    {/* Stars */}
                    <div className="flex gap-1">
                      {Array.from({ length: t.estrellas }).map((_, i) => (
                        <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="text-neutral-300 text-sm leading-relaxed italic flex-1">
                      &ldquo;{t.texto}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-2 border-t border-neutral-800">
                      <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-white text-sm">{t.iniciales}</span>
                      </div>
                      <div>
                        <p className="text-neutral-100 font-semibold text-sm">{t.nombre}</p>
                        <p className="text-neutral-500 text-xs">{t.auto}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nav buttons */}
          <div className="flex justify-center gap-3 mt-8">
            <button
              onClick={scrollPrev}
              className="w-10 h-10 rounded-full border border-neutral-700 hover:border-orange-500 flex items-center justify-center text-neutral-400 hover:text-orange-500 transition-all duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={scrollNext}
              className="w-10 h-10 rounded-full border border-neutral-700 hover:border-orange-500 flex items-center justify-center text-neutral-400 hover:text-orange-500 transition-all duration-200"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* Google rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-neutral-400 hover:text-orange-400 transition-colors text-sm"
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span>4.9 / 5.0 en Google Maps</span>
            <span className="text-neutral-600">â†’</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

