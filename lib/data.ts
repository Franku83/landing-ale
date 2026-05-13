import type { Servicio, Testimonio, PrecioItem, PasoItem, GaleriaItem, FAQItem } from '@/types'

export const servicios: Servicio[] = [
  {
    id: 1,
    icon: 'Zap',
    titulo: 'Tuning de Motor',
    descripcion: 'ECU remap, optimización de potencia y torque, chip tuning personalizado para tu vehículo.',
  },
  {
    id: 2,
    icon: 'Search',
    titulo: 'Escaneo OBD2',
    descripcion: 'Diagnóstico computarizado completo, lectura de fallas, sensores y sistemas electrónicos.',
  },
  {
    id: 3,
    icon: 'Wrench',
    titulo: 'Mecánica General',
    descripcion: 'Motor, frenos, suspensión, transmisión y todo tipo de reparación mecánica con garantía.',
  },
  {
    id: 4,
    icon: 'Star',
    titulo: 'Tuning Estético',
    descripcion: 'Body kit, llantas deportivas, iluminación LED y personalización exterior premium.',
  },
]

export const testimonios: Testimonio[] = [
  {
    id: 1,
    nombre: 'Carlos Mendoza',
    auto: 'Toyota Corolla 2020',
    estrellas: 5,
    texto: 'Excelente servicio. Llevé mi Corolla para un diagnóstico y encontraron el problema en minutos. Muy profesionales y precios justos.',
    iniciales: 'CM',
  },
  {
    id: 2,
    nombre: 'Laura García',
    auto: 'Honda Civic 2019',
    estrellas: 5,
    texto: 'El mejor taller de tuning de la ciudad. Le hicieron el remap a mi Civic y la diferencia en potencia es increíble. 100% recomendado.',
    iniciales: 'LG',
  },
  {
    id: 3,
    nombre: 'Roberto Silva',
    auto: 'Volkswagen Golf GTI',
    estrellas: 5,
    texto: 'Trabajo impecable y muy rápido. En 2 horas tuve mi auto listo con el diagnóstico completo y todo solucionado. Volveré sin duda.',
    iniciales: 'RS',
  },
  {
    id: 4,
    nombre: 'Andrés Torres',
    auto: 'Chevrolet Cruze 2021',
    estrellas: 5,
    texto: 'Me sorprendió la precisión del diagnóstico. Detectaron una falla que otros talleres no vieron. Gran equipo y muy profesionales.',
    iniciales: 'AT',
  },
  {
    id: 5,
    nombre: 'Mariana López',
    auto: 'Ford Mustang 2018',
    estrellas: 5,
    texto: 'Llevé mi Mustang para un tune y quedé impresionada. +40hp de diferencia y el auto responde mucho mejor. Trabajo de primera.',
    iniciales: 'ML',
  },
]

export const precios: PrecioItem[] = [
  {
    id: 1,
    nombre: 'Diagnóstico',
    precio: '$45',
    descripcion: 'Escaneo completo para conocer el estado real de tu vehículo.',
    incluye: [
      'Escaneo OBD2 completo',
      'Reporte detallado de fallas',
      'Revisión de sensores',
      '30 minutos de atención',
      'Asesoría personalizada',
    ],
    whatsappMsg: 'Hola! Me interesa el paquete de Diagnóstico ($45). ¿Cuándo tienen disponibilidad?',
  },
  {
    id: 2,
    nombre: 'Tuning Estándar',
    precio: '$120',
    descripcion: 'Diagnóstico completo más optimización ECU para mayor potencia.',
    incluye: [
      'Todo lo de Diagnóstico',
      'ECU remap básico',
      'Optimización de torque',
      'Test de potencia post-tune',
      'Garantía 3 meses',
    ],
    popular: true,
    whatsappMsg: 'Hola! Me interesa el paquete Tuning Estándar ($120). ¿Cuándo tienen disponibilidad?',
  },
  {
    id: 3,
    nombre: 'Premium',
    precio: '$280',
    descripcion: 'La experiencia completa: diagnóstico, tuning fino y garantía extendida.',
    incluye: [
      'Todo lo de Tuning Estándar',
      'Ajuste fino de mapa ECU',
      'Optimización de combustible',
      'Dyno run incluido',
      'Garantía 12 meses',
    ],
    whatsappMsg: 'Hola! Me interesa el paquete Premium ($280). ¿Cuándo tienen disponibilidad?',
  },
]

export const pasos: PasoItem[] = [
  {
    numero: 1,
    titulo: 'Contacto',
    descripcion: 'Escríbenos por WhatsApp o llama. Te responderemos en menos de 1 hora.',
    icono: 'MessageCircle',
  },
  {
    numero: 2,
    titulo: 'Diagnóstico',
    descripcion: 'Escaneo computarizado completo de tu vehículo para identificar fallas y oportunidades.',
    icono: 'Search',
  },
  {
    numero: 3,
    titulo: 'Presupuesto',
    descripcion: 'Cotización clara y detallada. Sin costos ocultos, sin sorpresas.',
    icono: 'FileText',
  },
  {
    numero: 4,
    titulo: 'Ejecución',
    descripcion: 'Trabajo garantizado, entregado a tiempo y con los más altos estándares de calidad.',
    icono: 'CheckCircle',
  },
]

export const galeriaItems: GaleriaItem[] = [
  { id: 1, categoria: 'Tuning', titulo: 'ECU Remap Honda Civic', descripcion: '+45hp · Mapa personalizado', gradient: 'from-orange-600 to-red-800' },
  { id: 2, categoria: 'Diagnóstico', titulo: 'Diagnóstico Toyota RAV4', descripcion: 'Falla sensor O2 detectada', gradient: 'from-blue-700 to-blue-900' },
  { id: 3, categoria: 'Mecánica', titulo: 'Suspensión Deportiva', descripcion: 'Kit completo Ford Focus', gradient: 'from-gray-600 to-gray-900' },
  { id: 4, categoria: 'Tuning', titulo: 'Chip Tuning VW Golf', descripcion: 'Stage 2 · +60hp torque', gradient: 'from-yellow-600 to-orange-800' },
  { id: 5, categoria: 'Tuning', titulo: 'Escape Deportivo', descripcion: 'Sistema completo inox', gradient: 'from-zinc-600 to-zinc-900' },
  { id: 6, categoria: 'Diagnóstico', titulo: 'Sistema Eléctrico BMW', descripcion: 'Diagnóstico módulo ABS', gradient: 'from-indigo-700 to-indigo-900' },
  { id: 7, categoria: 'Mecánica', titulo: 'Motor Completo Reconstruido', descripcion: 'Chevrolet Cruze 1.4T', gradient: 'from-red-800 to-rose-900' },
  { id: 8, categoria: 'Tuning', titulo: 'Intercooler Upgrade', descripcion: 'Performance +30% eficiencia', gradient: 'from-amber-600 to-orange-900' },
  { id: 9, categoria: 'Mecánica', titulo: 'Frenos de Alto Desempeño', descripcion: 'Discos perforados + pastillas', gradient: 'from-slate-600 to-slate-900' },
]

export const faqItems: FAQItem[] = [
  {
    pregunta: '¿Qué marcas y modelos atienden?',
    respuesta: 'Atendemos todas las marcas: Toyota, Honda, Volkswagen, Chevrolet, Ford, Hyundai, Kia, BMW, Mercedes-Benz, Nissan, Mazda y más. Tanto autos nacionales como importados.',
  },
  {
    pregunta: '¿Cuánto tiempo tarda un escaneo diagnóstico?',
    respuesta: 'El diagnóstico básico toma entre 30 y 60 minutos. Si incluye diagnóstico de sistemas específicos (transmisión, ABS, airbags), puede extenderse hasta 2 horas.',
  },
  {
    pregunta: '¿El tuning anula la garantía de fábrica?',
    respuesta: 'Depende del tipo de intervención. El tuning de software (ECU remap) puede afectar la garantía de fábrica en algunos casos. Te asesoramos antes de cualquier trabajo para que tomes una decisión informada.',
  },
  {
    pregunta: '¿Tienen garantía en los trabajos realizados?',
    respuesta: 'Sí. Todos nuestros trabajos tienen garantía: diagnóstico y mecánica general 90 días, tuning estándar 3 meses, paquete premium 12 meses. La garantía cubre partes y mano de obra.',
  },
  {
    pregunta: '¿Trabajan con autos diésel y gasolina?',
    respuesta: 'Sí, trabajamos con ambos tipos de motores. También atendemos vehículos híbridos. Para eléctricos puros, contáctanos para evaluar el servicio específico.',
  },
  {
    pregunta: '¿Puedo llevar mi auto sin cita previa?',
    respuesta: 'Aceptamos walk-ins para diagnósticos rápidos, pero recomendamos agendar cita para garantizar disponibilidad inmediata. Puedes reservar por WhatsApp en minutos.',
  },
  {
    pregunta: '¿Qué métodos de pago aceptan?',
    respuesta: 'Aceptamos efectivo, transferencia bancaria, tarjetas de crédito y débito. Para trabajos mayores a $100 ofrecemos financiamiento en hasta 3 cuotas sin interés.',
  },
  {
    pregunta: '¿Hacen servicio a domicilio?',
    respuesta: 'Ofrecemos servicio de grúa y diagnóstico a domicilio en casos especiales. El escaneo OBD2 puede realizarse en tu ubicación. Consulta disponibilidad y costos por WhatsApp.',
  },
]

export const marcas = ['Toyota', 'Honda', 'Volkswagen', 'Chevrolet', 'Ford', 'Hyundai', 'Nissan', 'BMW']

export const WHATSAPP_NUMBER = '1234567890'
export const TELEFONO = '+1 (234) 567-890'
export const DIRECCION = 'Av. Mecánica 1234, Zona Industrial'
export const EMAIL = 'contacto@autotunepro.com'
export const HORARIOS = {
  semana: 'Lunes a Viernes: 8:00 AM – 6:00 PM',
  sabado: 'Sábado: 8:00 AM – 2:00 PM',
  domingo: 'Domingo: Cerrado',
}
