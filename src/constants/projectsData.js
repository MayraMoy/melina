import proyecto1Img from '../assets/proyectos/proyecto1.jpg'
import proyecto2Img from '../assets/proyectos/proyecto2.jpg'
import proyecto3Img from '../assets/proyectos/proyecto3.jpg'

export const PROJECTS_SECTION = {
  title: 'Proyectos Académicos',
  items: [
    {
      id: 'aguja-y-alma',
      number: '01',
      title: 'Aguja & Alma',
      category: 'Marketing estratégico · Branding',
      description:
        'Proyecto de desarrollo estratégico de marca para una tienda de vinilos. Trabajé en su propuesta de valor, identidad, análisis de competidores, público objetivo y storytelling, buscando construir una marca que conecte la música con la nostalgia, la creatividad y la identidad personal.',
      image: proyecto1Img,
      stageBg: 'bg-[#6e1717]',
      previewTheme: {
        bg: 'from-[#6b1414] via-[#8c1d1d] to-[#3b0a0a]',
        accentText: 'text-[#f6e8e4]',
        tagline: 'Vinilos, nostalgia e identidad',
      },
      actions: [
        {
          id: 'aguja-proyecto',
          label: 'Aguja y Alma Proyecto',
          variant: 'outline',
          href: 'https://drive.google.com/file/d/1WQwhaqMgJqV1cmKPDvcXakSfa87rsb7O/view',
        },
      ],
    },
    {
      id: 'accesible',
      number: '02',
      title: 'Accesible',
      category: 'UX/UI · Diseño de experiencia',
      description:
        'Diseño de un prototipo de aplicación móvil que busca facilitar la autonomía de las personas al momento de elegir espacios accesibles. La propuesta permite buscar, filtrar y consultar información sobre las condiciones de accesibilidad de distintos lugares antes de visitarlos, priorizando una navegación intuitiva e inclusiva.',
      image: proyecto2Img,
      stageBg: 'bg-[#dbe2f4]',
      previewTheme: {
        bg: 'from-[#dbe3f5] via-[#e9eef9] to-[#cfd9f0]',
        accentText: 'text-[#1e293b]',
        tagline: 'Buscar · Comparar · Verificar · Decidir',
      },
      actions: [
        {
          id: 'accesible-investigacion',
          label: 'Investigación',
          variant: 'outline',
          href: 'https://drive.google.com/file/d/1Qgc3OLNdF9apOwoyjz-Gq49HjeKMiLNU/view',
        },
        {
          id: 'accesible-prototipo',
          label: 'Prototipo de App',
          variant: 'dark',
          href: 'https://drive.google.com/file/d/1Mf7lk6yzFv7SBkTGOObibxFuiffjvUSC/view',
        },
      ],
    },
    {
      id: 'la-jancita',
      number: '03',
      title: 'La Jancita',
      category: 'Diseño Web · Landing Page',
      description:
        'Diseño de un prototipo de landing page para una florería, desarrollado como propuesta para mejorar su presencia digital. El proyecto se enfoca en organizar la información del negocio, facilitar el acceso a sus datos principales y ofrecer una experiencia de navegación clara y adaptada a dispositivos móviles.',
      image: proyecto3Img,
      stageBg: 'bg-[#f6f1ee]',
      previewTheme: {
        bg: 'from-[#f9f6f3] via-[#ffffff] to-[#f4ecee]',
        accentText: 'text-[#2d4a3e]',
        tagline: 'Florería · Presencia digital',
      },
      actions: [
        {
          id: 'jancita-proyecto',
          label: 'La Jancita Proyecto',
          variant: 'outline',
          href: 'https://drive.google.com/file/d/1ZiiuXMlaG_VphQNrPdVtS5Mf97KtWaz0/view',
        },
        {
          id: 'jancita-prototipo',
          label: 'Prototipo de App',
          variant: 'dark',
          href: 'https://drive.google.com/file/d/1YUzI6UXWePRdwgC6yDMC18mfl93UHAHm/view',
        },
      ],
    },
  ],
}
