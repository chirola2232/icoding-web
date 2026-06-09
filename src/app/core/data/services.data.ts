export interface Service {
  title: string;
  description: string;
  highlights: string[];
  icon: 'printer' | 'handshake' | 'wrench' | 'package' | 'import' | 'settings';
}

export const SERVICES: Service[] = [
  {
    title: 'Venta de codificadores',
    icon: 'printer',
    description:
      'Asesoramiento para seleccionar codificadores Zenjet y equipos multimarca segun linea, sustrato, velocidad y entorno de trabajo.',
    highlights: ['Equipos TIJ', 'Multimarca', 'Integracion en linea']
  },
  {
    title: 'Alquiler con opcion de compra',
    icon: 'handshake',
    description:
      'Modalidad flexible para cubrir picos de produccion, validar tecnologia o incorporar equipamiento con menor inversion inicial.',
    highlights: ['Flexibilidad operativa', 'Escalabilidad', 'Soporte tecnico']
  },
  {
    title: 'Mantenimiento preventivo',
    icon: 'wrench',
    description:
      'Contratos adaptados a cada empresa, con o sin guardias, para reducir paradas no planificadas y sostener la disponibilidad de linea.',
    highlights: ['Planes a medida', 'Prevencion', 'Continuidad productiva']
  },
  {
    title: 'Repuestos multimarca',
    icon: 'package',
    description:
      'Provision de repuestos e insumos para mantener operativos los sistemas de codificacion instalados.',
    highlights: ['Stock critico', 'Insumos', 'Soporte posventa']
  },
  {
    title: 'Importacion de equipos e insumos',
    icon: 'import',
    description:
      'Gestion comercial y tecnica para importar soluciones de codificacion industrial y consumibles asociados.',
    highlights: ['Equipamiento', 'Insumos', 'Gestion especializada']
  },
  {
    title: 'Servicio tecnico industrial',
    icon: 'settings',
    description:
      'Diagnostico, puesta en marcha, asistencia y soporte para equipos de codificacion en plantas productivas.',
    highlights: ['Puesta en marcha', 'Diagnostico', 'Capacitacion']
  }
];
