export interface Servicio {
  id: number
  icon: string
  titulo: string
  descripcion: string
}

export interface Testimonio {
  id: number
  nombre: string
  auto: string
  estrellas: number
  texto: string
  iniciales: string
}

export interface PrecioItem {
  id: number
  nombre: string
  precio: string
  descripcion: string
  incluye: string[]
  popular?: boolean
  whatsappMsg: string
}

export interface PasoItem {
  numero: number
  titulo: string
  descripcion: string
  icono: string
}

export interface GaleriaItem {
  id: number
  categoria: 'Tuning' | 'Diagnóstico' | 'Mecánica'
  titulo: string
  descripcion: string
  gradient: string
}

export interface FAQItem {
  pregunta: string
  respuesta: string
}
