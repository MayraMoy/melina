import service1Img from '../assets/services/1.webp'
import service2Img from '../assets/services/2.webp'
import service3Img from '../assets/services/3.webp'
import service4Img from '../assets/services/4.webp'
import service5Img from '../assets/services/5.webp'

export const SERVICES_DATA = {
  title: 'MIS SERVICIOS',
  items: [
    {
      id: 'servicio-1',
      title: 'Community',
      image: service1Img,
      overlay: {
        heading: '-Community',
        lead: 'Gestiono la comunidad de tu marca',
        body: 'Administro las redes, programo publicaciones y acompaño la interacción con las personas que siguen tu negocio.',
      },
    },
    {
      id: 'servicio-2',
      title: 'Social Media',
      image: service2Img,
      overlay: {
        heading: '-Social Media',
        lead: 'Diseño la estrategia de redes sociales.',
        body: 'Defino objetivos, analizo al público y planifico qué comunicar, en qué canales y con qué propósito.',
      },
    },
    {
      id: 'servicio-3',
      title: 'Creadora de contenido',
      image: service3Img,
      overlay: {
        heading: '-Creadora de contenido',
        lead: 'Transformo ideas en publicaciones.',
        body: 'Creo videos, fotografías, diseños y textos pensados para comunicar tu marca de manera atractiva.',
      },
    },
    {
      id: 'servicio-4',
      title: 'Investigadora de mercado',
      image: service4Img,
      overlay: {
        heading: '-Investigadora de mercado',
        lead: 'Busco información para conocer tu entorno',
        body: 'Analizo a tus clientes, la competencia y las oportunidades que pueden existir para tu negocio.',
      },
    },
    {
      id: 'servicio-5',
      title: 'Estratega de marketing digital',
      image: service5Img,
      overlay: {
        heading: '-Estratega de marketing digital',
        lead: 'Conecto las distintas acciones con tus objetivos.',
        body: 'Pienso cómo integrar contenidos, canales y comunicación para acompañar las necesidades de tu negocio.',
      },
    },
  ],
}
