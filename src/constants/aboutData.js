import melinaPhoto from '../assets/melinaAbout.webp'
import adobeLogo from '../assets/logos/Adobe.svg.webp'
import canvaLogo from '../assets/logos/Canva.png'
import capcutLogo from '../assets/logos/capcut.png'
import figmaLogo from '../assets/logos/figma.png'
import mailchimpLogo from '../assets/logos/unnamed.png'
import metaLogo from '../assets/logos/meta.png'

export const ABOUT_DATA = {
  badge: 'SOBRE MI',
  bioParts: [
    { text: 'Soy Yanella Moyano, tengo 22 años actualmente estoy estudiando ', bold: false },
    { text: 'Marketing y Negocios Digitales', bold: true },
    {
      text: ' UPC. Me apasiona crear contenido con intención. No me quedo solo en lo visual: investigo, analizo y pienso cada pieza para que realmente conecte y cumpla un objetivo. Soy creativa, detallista y muy ',
      bold: false,
    },
    { text: 'comprometida con cada proyecto en el que trabajo', bold: true },
    {
      text: '. Me gusta involucrarme en todo el proceso y dar lo mejor de mí en cada idea.',
      bold: false,
    },
  ],
  trainingTitle: 'CAPACITACIÓN:',
  trainings: [
    'Storytelling en el marketing digital.',
    'Publicidad en redes sociales.',
    'Introducción al comportamiento del consumidor.',
    'Efectivos sitio web de negocio',
  ],
  skillsTitle: 'HABILIDADES:',
  skills: [
    { id: 'canva', name: 'Canva', logo: canvaLogo },
    { id: 'capcut', name: 'CapCut', logo: capcutLogo },
    { id: 'figma', name: 'Figma', logo: figmaLogo },
    { id: 'mailchimp', name: 'Mailchimp', logo: mailchimpLogo },
    { id: 'meta', name: 'Meta Business', logo: metaLogo },
    { id: 'illustrator', name: 'Adobe Illustrator', logo: adobeLogo },
  ],
  photo: {
    src: melinaPhoto,
    alt: 'Melina Yanella Moyano',
    label: 'YM',
  },
}
