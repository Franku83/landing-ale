'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/utils'
import { TELEFONO, EMAIL, DIRECCION, HORARIOS } from '@/lib/data'

const schema = z.object({
  nombre: z.string().min(2, 'Ingresa tu nombre completo'),
  telefono: z.string().min(7, 'Teléfono inválido').max(15, 'Teléfono muy largo'),
  servicio: z.string().min(1, 'Selecciona un servicio'),
  mensaje: z.string().optional(),
})

type FormData = z.infer<typeof schema>

const serviciosOptions = [
  'Tuning de Motor (ECU Remap)',
  'Escaneo y Diagnóstico OBD2',
  'Mecánica General',
  'Tuning Estético',
  'Consulta / Presupuesto',
]

export default function Contacto() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = (data: FormData) => {
    const link = whatsappLink({
      nombre: data.nombre,
      servicio: data.servicio,
      telefono: data.telefono,
    })
    const fullLink = data.mensaje
      ? link + encodeURIComponent(`\nMensaje adicional: ${data.mensaje}`)
      : link
    window.open(fullLink, '_blank')
    reset()
  }

  return (
    <section id="contacto" className="bg-[#0a0a0a] py-20">
      <div className="section-container">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-['Bebas_Neue'] text-4xl md:text-5xl text-neutral-100 tracking-wider mb-3">
            Contacta con <span className="text-orange-500">Nosotros</span>
          </h2>
          <p className="text-neutral-400 text-base max-w-lg mx-auto">
            Respuesta garantizada en menos de 1 hora
          </p>
          <div className="mx-auto mt-3 w-16 h-1 bg-orange-500 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-[#111111] border border-neutral-800 rounded-2xl p-8">
              <h3 className="font-['Bebas_Neue'] text-2xl text-neutral-100 tracking-wide mb-6">
                Envíanos un mensaje
              </h3>
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                {/* Nombre */}
                <div>
                  <label className="block text-neutral-400 text-sm mb-1.5">
                    Nombre completo *
                  </label>
                  <input
                    {...register('nombre')}
                    placeholder="Tu nombre"
                    className="w-full bg-[#0a0a0a] border border-neutral-800 rounded-xl px-4 py-3 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-orange-500 transition-colors text-sm"
                  />
                  {errors.nombre && (
                    <p className="text-red-400 text-xs mt-1">{errors.nombre.message}</p>
                  )}
                </div>

                {/* Teléfono */}
                <div>
                  <label className="block text-neutral-400 text-sm mb-1.5">Teléfono *</label>
                  <input
                    {...register('telefono')}
                    placeholder="+1 234 567 890"
                    type="tel"
                    className="w-full bg-[#0a0a0a] border border-neutral-800 rounded-xl px-4 py-3 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-orange-500 transition-colors text-sm"
                  />
                  {errors.telefono && (
                    <p className="text-red-400 text-xs mt-1">{errors.telefono.message}</p>
                  )}
                </div>

                {/* Servicio */}
                <div>
                  <label className="block text-neutral-400 text-sm mb-1.5">
                    Tipo de servicio *
                  </label>
                  <select
                    {...register('servicio')}
                    className="w-full bg-[#0a0a0a] border border-neutral-800 rounded-xl px-4 py-3 text-neutral-100 focus:outline-none focus:border-orange-500 transition-colors text-sm appearance-none cursor-pointer"
                  >
                    <option value="">Selecciona un servicio...</option>
                    {serviciosOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  {errors.servicio && (
                    <p className="text-red-400 text-xs mt-1">{errors.servicio.message}</p>
                  )}
                </div>

                {/* Mensaje */}
                <div>
                  <label className="block text-neutral-400 text-sm mb-1.5">
                    Mensaje adicional
                  </label>
                  <textarea
                    {...register('mensaje')}
                    placeholder="Cuéntanos más sobre tu vehículo o consulta..."
                    rows={3}
                    className="w-full bg-[#0a0a0a] border border-neutral-800 rounded-xl px-4 py-3 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-orange-500 transition-colors text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 hover:shadow-[0_0_25px_rgba(249,115,22,0.35)] text-sm"
                >
                  <MessageCircle size={18} />
                  Enviar por WhatsApp
                </button>

                <p className="text-neutral-600 text-xs text-center">
                  Al enviar, se abrirá WhatsApp con tu mensaje predefinido
                </p>
              </form>
            </div>
          </motion.div>

          {/* Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Contact info cards */}
            <div className="grid grid-cols-1 gap-4">
              {[
                { icon: Phone, label: 'Teléfono', value: TELEFONO, href: `tel:+1234567890` },
                { icon: MessageCircle, label: 'WhatsApp', value: 'Escríbenos ahora', href: 'https://wa.me/1234567890' },
                { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
                { icon: MapPin, label: 'Dirección', value: DIRECCION, href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-[#111111] border border-neutral-800 rounded-xl p-4 hover:border-orange-500/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500/20 transition-colors">
                    <Icon size={18} className="text-orange-500" />
                  </div>
                  <div>
                    <p className="text-neutral-500 text-xs">{label}</p>
                    <p className="text-neutral-100 text-sm font-medium">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Horarios */}
            <div className="bg-[#111111] border border-neutral-800 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={16} className="text-orange-500" />
                <h4 className="text-neutral-100 font-semibold text-sm">Horarios de Atención</h4>
              </div>
              <div className="flex flex-col gap-1.5">
                {Object.values(HORARIOS).map((h) => (
                  <p key={h} className="text-neutral-400 text-sm">{h}</p>
                ))}
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="rounded-xl overflow-hidden border border-neutral-800 flex-1 min-h-[180px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.0!2d-70.6693!3d-33.4489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDI2JzU2LjAiUyA3MMKwNDAnMDkuNSJX!5e0!3m2!1ses!2scl!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '180px', filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación del taller"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

