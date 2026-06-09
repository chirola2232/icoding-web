export interface ProductVideo {
  title: string;
  description: string;
  src: string;
  poster: string;
}

export const PRODUCT_VIDEOS: readonly ProductVideo[] = [
  {
    title: 'Vista 360 · Acero',
    description: 'Recorrido exterior del codificador con terminacion metalica y conectividad integrada.',
    src: 'assets/videos/codificacion-en-linea.mp4',
    poster: 'assets/video-posters/zenjet-acero.jpg'
  },
  {
    title: 'Vista 360 · Grafito',
    description: 'Detalle del gabinete compacto, cabezal TIJ y disposicion de los componentes.',
    src: 'assets/videos/aplicacion-industrial-02.mp4',
    poster: 'assets/video-posters/zenjet-grafito.jpg'
  },
  {
    title: 'Vista 360 · Aluminio',
    description: 'Visualizacion completa del cuerpo de aluminio para integraciones industriales.',
    src: 'assets/videos/aplicacion-industrial-03.mp4',
    poster: 'assets/video-posters/zenjet-aluminio.jpg'
  },
  {
    title: 'Vista 360 · Bicolor',
    description: 'Perspectiva del equipo y sus superficies de acceso para operacion y mantenimiento.',
    src: 'assets/videos/aplicacion-industrial-04.mp4',
    poster: 'assets/video-posters/zenjet-bicolor.jpg'
  }
];
