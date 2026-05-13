import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function whatsappLink(params?: { nombre?: string; servicio?: string; telefono?: string }) {
  const numero = '1234567890'
  let mensaje = 'Hola! Me interesa conocer más sobre sus servicios de tuning y diagnóstico.'
  if (params?.nombre || params?.servicio || params?.telefono) {
    mensaje = `Hola! Soy ${params.nombre ?? ''}, me interesa el servicio de ${params.servicio ?? 'tuning/diagnóstico'}. Mi teléfono es ${params.telefono ?? ''}.`
  }
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
}

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6 },
}
