import pieza1 from '../assets/piezas/1.png'
import pieza2 from '../assets/piezas/2.png'
import pieza3 from '../assets/piezas/3.png'
import pieza4 from '../assets/piezas/4.png'
import pieza5 from '../assets/piezas/5.png'
import pieza6 from '../assets/piezas/6.png'
import pieza7 from '../assets/piezas/7.png'
import pieza8 from '../assets/piezas/8.png'
import muestraVideo from '../assets/videos/muestra1.mp4'
import muestra2Video from '../assets/videos/muestra2.mp4'

export const CONTENT_CREATION_DATA = {
  title: 'CREACIÓN Y EDICIÓN DE CONTENIDO Y PIEZAS',
  instagramHandle: 'cmdigital_yanellamoyano',
  videos: [
    {
      id: 'pelo-art',
      title: 'AROMAS DEL URITORCO',
      videoSrc: muestraVideo,
    },
    {
      id: 'aromas-del-uritorco',
      title: 'FIESTA DEL ALFAJOR',
      videoSrc: muestra2Video,
    },
  ],
  adStrips: [
    {
      id: 'anuncio-1',
      images: [
        { src: pieza1, alt: 'Pieza gráfica 1' },
        { src: pieza2, alt: 'Pieza gráfica 2' },
        { src: pieza3, alt: 'Pieza gráfica 3' },
        { src: pieza4, alt: 'Pieza gráfica 4' },
      ],
    },
    {
      id: 'anuncio-2',
      images: [
        { src: pieza5, alt: 'Pieza gráfica 5' },
        { src: pieza6, alt: 'Pieza gráfica 6' },
        { src: pieza7, alt: 'Pieza gráfica 7' },
        { src: pieza8, alt: 'Pieza gráfica 8' },
      ],
    },
  ],
}
