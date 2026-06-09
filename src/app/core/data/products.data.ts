export interface Product {
  id: string;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  applications: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'zenjet-dynamic',
    name: 'Zenjet Dynamic',
    eyebrow: 'TIJ compacto para embalaje primario',
    image: 'assets/media/zenjet-dynamic.jpg',
    imageAlt: 'Codificador industrial Zenjet Dynamic',
    description:
      'Codificador industrial compacto con tecnologia de cartucho HP, microcontrolador integrado y carcasa de aluminio anodizado para entornos productivos exigentes.',
    features: [
      'Altura de impresion hasta 12.5 mm',
      'Fotocelula incorporada en el cabezal',
      'Conexion WiFi, Ethernet y USB',
      'Fuentes TrueType y codigos 1D/2D',
      'Reconocimiento inteligente de cartucho'
    ],
    applications: ['Alimentos y bebidas', 'Farmaceutica', 'Quimica', 'Bienes de consumo']
  },
  {
    id: 'zenjet-essential',
    name: 'Zenjet Essential',
    eyebrow: 'Solucion eficiente para embalaje secundario',
    image: 'assets/media/zenjet-essential.jpg',
    imageAlt: 'Codificador industrial Zenjet Essential',
    description:
      'Equipo todo en uno para codificacion grafica de alta definicion, pensado para integrarse rapidamente en lineas de transporte y sistemas de envasado.',
    features: [
      'Altura de impresion hasta 12.5 mm',
      'Ethernet y USB',
      'Fotocelula integrada',
      'Calidad grafica sin matriz de puntos',
      'Configuracion automatica de parametros de tinta'
    ],
    applications: ['Cajas', 'Estuches', 'Etiquetas', 'Embalaje secundario']
  },
  {
    id: 'zenjet-handy',
    name: 'Zenjet Handy',
    eyebrow: 'Marcado manual movil',
    image: 'assets/media/zenjet-handy.jpg',
    imageAlt: 'Codificador manual Zenjet Handy',
    description:
      'Impresora liviana y compacta para marcar textos, codigos e imagenes de alta resolucion en multiples ubicaciones sin depender de una instalacion fija.',
    features: [
      'Bateria de larga duracion',
      'Encoder y fotocelula incorporados',
      'Resolucion hasta 600 dpi',
      'Carga de mensajes por USB y WiFi',
      'Uso simple para operarios'
    ],
    applications: ['Lotes cortos', 'Marcado fuera de linea', 'Depositos', 'Piezas y embalajes']
  },
  {
    id: 'zenjet-ultra',
    name: 'Zenjet Ultra',
    eyebrow: 'Proteccion IP65 para ambientes complejos',
    image: 'assets/media/zenjet-ultra.jpg',
    imageAlt: 'Codificador industrial sellado Zenjet Ultra',
    description:
      'Impresora TIJ sellada para lineas humedas o polvorientas, con conexiones protegidas y desempeno estable durante procesos de limpieza industrial.',
    features: [
      'Certificacion IP65',
      'Conectores externos IP67',
      'Velocidad hasta 180 m/min a 300 dpi',
      'Cabezal e interfaz impermeables',
      'Ideal para limpieza frecuente de linea'
    ],
    applications: ['Alimentos y bebidas', 'Quimica', 'Farmaceutica', 'Materiales plasticos']
  },
  {
    id: 'zenjet-slim',
    name: 'Zenjet Slim',
    eyebrow: 'Codificacion en espacios reducidos',
    image: 'assets/media/zenjet-slim.jpg',
    imageAlt: 'Codificador industrial compacto Zenjet Slim',
    description:
      'Codificador compacto con carcasa de aluminio fresado, disenado para aplicaciones con poco espacio disponible y envasadoras multipista.',
    features: [
      'Formato delgado para integraciones ajustadas',
      'Altura de impresion hasta 12.5 mm',
      'Resolucion hasta 600 dpi',
      'Fuentes TrueType',
      'Reconocimiento inteligente de cartucho'
    ],
    applications: ['Multipistas', 'Flowpacks', 'Etiquetado', 'Lineas compactas']
  },
  {
    id: 'zenjet-multi',
    name: 'Zenjet Multi',
    eyebrow: 'Control Dream 2/4 para multiples cabezales',
    image: 'assets/media/zenjet-multi.jpg',
    imageAlt: 'Controlador industrial Zenjet Multi Dream 2/4',
    description:
      'Sistema de control para operar varios cabezales en superficies absorbentes, semiabsorbentes y no absorbentes con gestion intuitiva para operarios.',
    features: [
      'Hasta 50 mm con 4 cabezales',
      'Velocidad hasta 180 m/min a 300 dpi',
      'Resolucion hasta 600 dpi',
      'Parametros almacenables por necesidad de impresion',
      'Integracion lateral o superior'
    ],
    applications: ['Alimentos', 'Quimica', 'Materiales de construccion', 'Farmaceutica']
  }
];
