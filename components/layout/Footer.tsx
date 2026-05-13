import Link from 'next/link'
import { MapPin, Phone, Mail } from 'lucide-react'
import { TELEFONO, EMAIL, DIRECCION } from '@/lib/data'

const SocialIcons = [
  { label: 'Instagram', symbol: 'IG' },
  { label: 'YouTube', symbol: 'YT' },
  { label: 'Facebook', symbol: 'FB' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0a0a0a] border-t border-neutral-800 pt-16 pb-8">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="#inicio" className="inline-block mb-6">
              <h2 className="font-['Bebas_Neue'] text-3xl tracking-wider text-orange-500">
                AUTOTUNE <span className="text-white">PRO</span>
              </h2>
            </Link>
            <p className="text-neutral-400 max-w-sm mb-8 leading-relaxed text-sm">
              Elevando el estándar del tuning y diagnóstico automotriz. Pasión por la potencia,
              obsesión por la precisión.
            </p>
            <div className="flex gap-4">
              {SocialIcons.map(({ label, symbol }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-10 h-10 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center text-neutral-400 hover:text-orange-500 hover:border-orange-500 transition-all text-xs font-bold"
                >
                  {symbol}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">
              Navegación
            </h4>
            <ul className="space-y-3">
              {[
                ['Inicio', '#inicio'],
                ['Servicios', '#servicios'],
                ['Sobre Nosotros', '#sobre-mi'],
                ['Galería', '#galeria'],
                ['Planes', '#precios'],
                ['FAQ', '#faq'],
                ['Contacto', '#contacto'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-neutral-400 hover:text-orange-500 transition-colors text-sm"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-neutral-400 text-sm">
                <MapPin size={16} className="text-orange-500 shrink-0 mt-0.5" />
                <span>{DIRECCION}</span>
              </li>
              <li className="flex gap-3 text-neutral-400 text-sm">
                <Phone size={16} className="text-orange-500 shrink-0" />
                <span>{TELEFONO}</span>
              </li>
              <li className="flex gap-3 text-neutral-400 text-sm">
                <Mail size={16} className="text-orange-500 shrink-0" />
                <span>{EMAIL}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-xs">
            © {currentYear} AutoTune Pro. Todos los derechos reservados.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-neutral-600 hover:text-neutral-400 text-xs transition-colors">
              Política de Privacidad
            </Link>
            <Link href="#" className="text-neutral-600 hover:text-neutral-400 text-xs transition-colors">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
