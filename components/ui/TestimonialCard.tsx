import { Star } from 'lucide-react'
import type { Testimonio } from '@/types'

interface TestimonialCardProps {
  testimonio: Testimonio
}

export default function TestimonialCard({ testimonio }: TestimonialCardProps) {
  return (
    <div className="bg-[#111111] border border-neutral-800 rounded-2xl p-6 flex flex-col h-full">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0">
          {testimonio.iniciales}
        </div>
        <div>
          <h4 className="font-bold text-neutral-100 leading-tight">{testimonio.nombre}</h4>
          <p className="text-sm text-neutral-400">{testimonio.auto}</p>
        </div>
      </div>
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < testimonio.estrellas ? 'fill-yellow-400 text-yellow-400' : 'text-neutral-700'}
          />
        ))}
      </div>
      <p className="text-neutral-300 italic leading-relaxed flex-grow">
        &ldquo;{testimonio.texto}&rdquo;
      </p>
    </div>
  )
}
