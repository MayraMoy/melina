import communityImg from '../assets/services/Community.png'
import creadoraImg from '../assets/services/creadora.png'
import socialImg from '../assets/services/social.png'

export const SERVICES_DATA = {
  title: 'MIS SERVICIOS',
  items: [
    {
      id: 'community-management',
      title: 'Community Management',
      description:
        'Gestión de comunidades, atención de mensajes, interacción y seguimiento de las redes sociales.',
      image: communityImg,
    },
    {
      id: 'social-media',
      title: 'Social Media',
      description:
        'Estrategia digital, planificación de contenidos, investigación de mercado, objetivos y posicionamiento de marca.',
      image: socialImg,
    },
    {
      id: 'creacion-de-contenido',
      title: 'Creación de contenido',
      description:
        'Diseño de piezas gráficas, edición de reels, fotografía y producción de contenido para redes sociales.',
      image: creadoraImg,
    },
  ],
}
