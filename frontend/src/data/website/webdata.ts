import logo from "../../assets/img/logo.png"
import registerImg from "../../assets/img/seven.webp"
import encuentranosImg from "../../assets/img/one.webp"
import historyImg from "../../assets/img/eight.webp"

export type TRoute = {
  label: string;
  url: string;
}

export type RouteKey =
  | "home"
  | "about"
  | "terms-conditions"
  | "contact"
  | "socias"

const navRoutes: TRoute[] = [
  {
    label: "Inicio",
    url: "/"
  },
  {
    label: "Socias",
    url: "/socias"
  },
  {
    label: "Quiénes somos",
    url: "/asociacion"
  },
  {
    label: "Contacto",
    url: "/contacto"
  },

]

const guestRoutes: TRoute[] = [
  {
    label: "Iniciar Sesión",
    url: "/acceso"
  },
  {
    label: "Registrarse",
    url: "/registro"
  },
]

const userRoutes: TRoute[] = [
  {
    label: "Perfil",
    url: "/perfil"
  },
  {
    label: "Cerrar Sesión",
    url: "/cerrar-sesion"
  },
]

const footerRoutes: TRoute[] = [
  {
    label: "Inicio",
    url: "/"
  },
  {
    label: "Encuéntranos",
    url: "/socias"
  },
  {
    label: "Quiénes somos",
    url: "/asociacion"
  },
  {
    label: "Contacto",
    url: "/contacto"
  },
  {
    label: "Términos y Condiciones",
    url: "/terminos-condiciones"
  },
]


export interface TWorker {
  cargo: string;
  nombre: string;
  ciudad: string;
  contexto: string;
}

export interface TContactInfo {
  phone: string;
  email: string;
  pressEmail: string;
  address: string;
  schedule: string;
}

export interface TRouteSection {
  title: string;
  paragraphs: string[];
}

export interface THighlight {
  topHeader?: string;
  title: string;
  lines: string[];
  image: string;
  action: TRoute;
}

export interface TAuthPageData {
  routeName: string;
  heroTitle: string;
  eyebrow: string;
  lead: string;
  paragraphs: string[];
  note: string;
  cta: TRoute;
}

export interface TRouteData {
  routeName: string;
  heroTitle: string;
  eyebrow?: string;
  lead?: string;
  heroTagline?: string;
  heroImage?: string;
  heroCaption?: string;
  heroLines?: string[];
  heroSubtitleLines?: string[];
  paragraphs: string[];
  sections?: TRouteSection[];
  workers?: TWorker[];
  contactInfo?: TContactInfo;
  highlights?: THighlight[];
  callToAction?: TRoute;
}

export interface TWebsiteData {
  title: string;
  brand_name: string;
  brand_logo: string;
  route_names: RouteKey[];
  routesData: Record<RouteKey, TRouteData>;
  navRoutes: TRoute[];
  guestRoutes: TRoute[];
  userRoutes: TRoute[];
  footerRoutes: TRoute[];
  authData: Record<"acceso" | "registro", TAuthPageData>;
  notFoundData: {
    title: string;
    message: string;
    cta: TRoute;
  };
}

const workers: TWorker[] = [
        {
          cargo: 'Presidencia',
          nombre: 'Clara Valdés',
          ciudad: 'Madrid / Lisboa',
          contexto: 'Productora ejecutiva especializada en coproducciones ibero-europeas y cine de no ficción.',
        },
        {
          cargo: 'Vicepresidencia',
          nombre: 'Marek Kowalski',
          ciudad: 'Varsovia / Berlín',
          contexto: 'Director de fotografía y docente; investiga la estética analógica y la arquitectura urbana.',
        },
        {
          cargo: 'Secretaría General',
          nombre: 'Sophie Moreau',
          ciudad: 'Lyon / Bruselas',
          contexto: 'Jurista cultural y asesora en políticas audiovisuales y movilidad creativa europea.',
        },
        {
          cargo: 'Vocalía de Programación y Arte',
          nombre: 'Elena Conti',
          ciudad: 'Bolonia / Roma',
          contexto: 'Comisaria de ciclos cinematográficos y restauradora de archivos fílmicos europeos.',
        },
        {
          cargo: 'Vocalía de Nuevas Socias',
          nombre: 'Nerea Etxebarria',
          ciudad: 'Bilbao / París',
          contexto: 'Montadora y supervisora de posproducción; impulsa el directorio profesional de la red.',
        },
        {
          cargo: 'Tesorería y Financiación Europea',
          nombre: 'Lukas Lindqvist',
          ciudad: 'Estocolmo / Copenhague',
          contexto: 'Gestor cultural experto en fondos públicos nórdicos y auditoría de coproducciones independientes.',
        },
        {
          cargo: 'Vocalía de Prensa y Crítica Cinematográfica',
          nombre: 'Inês Ferreira',
          ciudad: 'Oporto / Madrid',
          contexto: 'Periodista cultural y editora de ensayos sobre cine contemporáneo y narrativa visual.',
        },
        {
          cargo: 'Vocalía de Sonido y Música Original',
          nombre: 'Tobias Brenner',
          ciudad: 'Viena / Múnich',
          contexto: 'Diseñador sonoro y compositor enfocado en paisajes acústicos urbanos y cine documental.',
        },
        {
          cargo: 'Vocalía de Guion y Laboratorios',
          nombre: 'Chloé Laurent',
          ciudad: 'Bruselas / Ginebra',
          contexto: 'Guionista y tutora de desarrollo en residencias creativas de cine de autor en Europa.',
        },
        {
          cargo: 'Vocalía de Sostenibilidad en Rodajes',
          nombre: 'Matteo Bellini',
          ciudad: 'Turín / Milán',
          contexto: 'Jefe de producción dedicado a protocolos de rodaje ecológico y eficiencia energética en set.',
        },
        {
          cargo: 'Vocalía de Arquitectura y Escenografía',
          nombre: 'Katrin Hoffmann',
          ciudad: 'Hamburgo / Róterdam',
          contexto: 'Directora de arte y diseñadora espacial; explora la relación entre espacio urbano y puesta en escena.',
        },
        {
          cargo: 'Vocalía de Distribución y Festivales',
          nombre: 'Mikkel Sørensen',
          ciudad: 'Aarhus / Ámsterdam',
          contexto: 'Programador y agente de ventas especializado en circuitos de salas independientes europeas.',
        },
        {
          cargo: 'Vocalía de Restauración y Patrimonio Fílmico',
          nombre: 'Agnès Delacroix',
          ciudad: 'París / Toulouse',
          contexto: 'Archivista audiovisual dedicada a la digitalización de cine mudo europeo y conservación de nitratos.',
        },
        {
          cargo: 'Vocalía de Nuevas Narrativas y Documental',
          nombre: 'Janis Berzins',
          ciudad: 'Riga / Tallin',
          contexto: 'Realizador de cine ensayo y documental observacional sobre memoria urbana en el Báltico.',
        },
        {
          cargo: 'Coordinación de Residencias Artísticas',
          nombre: 'Beatriz Almeida',
          ciudad: 'Coímbra / Sevilla',
          contexto: 'Gestora cultural y comisaria de intercambios creativos entre escuelas de cine y centros de arte.',
        },
        {
          cargo: 'Vocalía de Color y Posproducción',
          nombre: 'Stefan Novak',
          ciudad: 'Praga / Bratislava',
          contexto: 'Colorista senior especializado en etalonaje híbrido y flujos de trabajo HDR para salas de cine.',
        },
]


export const homeData: TRouteData = {
    routeName: 'Inicio',
    heroTitle: 'Encuentra a la socia ideal para tu arte.',
    heroTagline: 'Una nueva perspectiva',
    heroLines: ['Encuentra a la', 'socia ideal para', 'tu arte.'],
    heroSubtitleLines: [
      'Nuestros pensamientos artísticos reflejan',
      'la realidad de nuestra sociedad, nosotros nos ocupamos de',
      'llevarlos a su mejor versión.',
    ],
    callToAction: {
      label: 'Comenzar',
      url: '/socias',
    },
    paragraphs: [
      'El lugar para desarrollar tu contenido audiovisual, junto a las socias ideales. En un ecosistema cultural dominado por la prisa y el ruido constante de las pantallas, la Asociación APPA nace como un espacio independiente dedicado a observar la cultura, la arquitectura, el cine y la vida cotidiana con una mirada pausada y crítica. Cada proyecto cinematográfico o artístico requiere algo más que recursos técnicos: necesita complicidad creativa, rigor editorial y un diálogo honesto entre quienes escriben, dirigen, producen y dan forma visual a las historias que permanecen en la memoria colectiva.',
      'Los lugares que construimos moldean las vidas que llevamos; una mirada más cercana a la ciudad y a las posibilidades que se esconden a plena vista nos permite descubrir narrativas que suelen pasar desapercibidas. Desde nuestra portada editorial hasta el directorio profesional de socias, conectamos a creadoras, directoras de fotografía, montadoras, guionistas y programadoras culturales de toda Europa para impulsar coproducciones independientes, ensayos visuales y periodismo cinematográfico de fondo. Creemos que las grandes obras audiovisuales surgen cuando el talento adecuado se encuentra en el momento preciso, sin intermediarios opacos y con total respeto por la autoría y la visión artística de cada integrante de la comunidad.',
      'Explora nuestras crónicas recientes sobre cultura visual, diseño y perspectivas urbanas, suscríbete a nuestra edición dominical para recibir lecturas seleccionadas directamente en tu correo y accede al directorio profesional para descubrir perfiles afines que lleven tu próximo rodaje, exposición o investigación audiovisual al siguiente nivel. Ya sea que busques una socia técnica para un largometraje documental, una comisaria para un ciclo de cine europeo o un espacio para compartir tus ensayos críticos, aquí encontrarás una red viva comprometida con la excelencia y la colaboración.',
    ],
    highlights: [
      {
        topHeader: 'Verificado',
        title: 'Encuéntranos',
        lines: [
          'Encuentra a la socia ideal para tus proyectos audiovisuales',
          'Nuestra misión es ayudarte.',
        ],
        image: encuentranosImg,
        action: {
          label: 'Ver el directorio',
          url: '/socias',
        },
      },
      {
        topHeader: 'Verificado',
        title: 'Hazte socia',
        lines: [
          'Descubre proyectos apasionantes para sacar partido a tu arte',
          'Nuestro programa de asociación te ayudará a sacar tu mejor versión',
        ],
        image: registerImg,
        action: {
          label: 'Conocer la asociación',
          url: '/asociacion',
        },
      },
    ],
  }

export const aboutData: TRouteData = {
      routeName: 'La asociación (quiénes somos, junta, estatutos)',
      heroTitle: 'Nuestra historia',
      eyebrow: 'La asociación',
      lead: 'Una plataforma editorial y comunitaria independiente que observa la cultura, la arquitectura y el cine europeo con una mirada pausada.',
      heroImage: historyImg,
      heroCaption: 'Creemos que las buenas películas necesitan tiempo: tiempo para ser investigadas, rodadas, montadas y dialogadas con el público en sala.',
      paragraphs: [
        'Asociación APPA es una plataforma editorial y comunitaria independiente que explora la cultura, la arquitectura, el cine europeo y lo cotidiano. Seguimos de cerca las ideas, las personas y los espacios que definen nuestra manera de vivir y de narrar el mundo a través de la imagen en movimiento. Más allá del ruido informativo y del desplazamiento infinito sin sentido, abrimos un espacio sereno para historias con punto de vista propio: palabras meditadas, conexiones inesperadas entre disciplinas artísticas y una perspectiva renovada sobre la creación audiovisual contemporánea.',
      ],
      sections: [
        {
          title: 'La junta',
          paragraphs: [
            'La Junta Directiva de la Asociación APPA reúne a cineastas, productoras, montadoras y programadoras de distintos polos audiovisuales europeos, comprometidas con la transparencia, la equidad y el impulso al talento emergente en el cine independiente.',
          ],
        },
        {
          title: 'Nuestra misión',
          paragraphs: [
            'Nuestra misión se sostiene sobre tres pilares fundamentales: la curiosidad constante para mirar detrás de cada plano, la iniciativa propia para defender una mirada autoral independiente y la creatividad con innovación para dar a las buenas películas el tiempo que necesitan para ser investigadas, rodadas y dialogadas con el público.',
          ],
        },
        {
          title: 'Estatutos',
          paragraphs: [
            'Artículo 1 — Denominación y ámbito territorial: La Asociación Europea de Profesionales del Audiovisual y las Artes (APPA) es una entidad cultural sin ánimo de lucro, con personalidad jurídica propia y ámbito de actuación en todo el territorio europeo, dedicada al fomento del cine independiente, la cultura visual y el periodismo cinematográfico.',
            'Artículo 2 — Fines de la Asociación: Son fines esenciales de APPA promover la colaboración profesional entre cineastas, técnicas y artistas; impulsar la difusión, preservación y análisis crítico del cine de autor; y fomentar la igualdad de oportunidades y la sostenibilidad en los rodajes.',
            'Artículo 3 — De las socias y su admisión: Podrán adquirir la condición de socia todas las profesionales mayores de edad vinculadas al sector audiovisual, cinematográfico, periodístico o artístico que compartan los fines de la Asociación y formalicen su inscripción en el portal oficial.',
            'Artículo 4 — Órganos de gobierno y transparencia: La Asociación se rige democráticamente por la Asamblea General y la Junta Directiva, elegida por un mandato de cuatro años. Todas las memorias anuales y cuentas auditadas son de acceso público para la comunidad.',
          ],
        },
        {
          title: 'Gobernanza',
          paragraphs: [
            'Todas las decisiones estratégicas de la Junta se someten anualmente a la Asamblea General de socias, garantizando una gobernanza participativa y abierta a nuevas propuestas culturales.',
          ],
        },
      ],
      workers: workers
}

export const sociasRouteData: TRouteData = {
    routeName: 'Encuéntranos (directorio de socias)',
    heroTitle: 'Directorio de Socias',
    eyebrow: 'Directorio',
    lead: 'Creadoras, técnicas, investigadoras y programadoras del audiovisual europeo, reunidas en un solo lugar.',
    heroTagline: 'Confidencialidad, profesionalidad.',
    paragraphs: [
      'El directorio profesional de la Asociación APPA reúne a creadoras, técnicas, investigadoras y programadoras del sector audiovisual europeo. Aquí puedes explorar perfiles por especialidad, ciudad o disponibilidad para encontrar a la socia ideal con la que desarrollar tu próximo largometraje, pieza documental, ensayo visual o ciclo de cine independiente.',
      'Cada ficha del directorio recoge la trayectoria, los proyectos recientes y las áreas de colaboración de nuestras integrantes. Creemos en las alianzas horizontales y transparentes: si un perfil encaja con la sensibilidad y necesidades técnicas de tu obra, puedes ponerte en contacto directo o escribir a nuestra coordinación de socias para facilitar una primera reunión.',
      'Si formas parte del sector cinematográfico, artístico o del periodismo cultural y deseas integrar tu perfil en la red europea de APPA, consulta los requisitos de admisión en nuestros estatutos o envíanos tu dossier profesional a través de la sección de contacto.',
    ],
    callToAction: {
      label: 'Contactar con coordinación',
      url: '/contacto',
    },
}

export const contactData: TRouteData = {
    routeName: 'Contacto',
    heroTitle: 'Hablemos de cine y colaboración',
    eyebrow: 'Contacto',
    lead: 'Coproducciones, prensa, programación y adhesiones: hablemos de tu próximo proyecto.',
    paragraphs: [
      '¿Tienes un proyecto audiovisual en marcha, deseas proponer un ensayo para nuestra edición editorial o quieres solicitar tu ingreso como socia de APPA? Nuestro equipo de coordinación atiende consultas relacionadas con coproducciones europeas, alianzas con festivales, prensa cultural y soporte técnico del portal.',
      'Atendemos de manera directa por correo electrónico y teléfono en horario de oficina centroeuropeo. Para envíos de dosieres, enlaces de visionado privado o propuestas de programación para ciclos de cine independiente, te recomendamos incluir una breve sinopsis y tu ciudad de residencia.',
      'También recibimos colaboraciones escritas, crónicas sobre arquitectura cinematográfica y reseñas de estrenos europeos. Toda comunicación se gestiona con estricta confidencialidad y respeto por la propiedad intelectual de cada autora.',
    ],
    contactInfo: {
      phone: '+34 910 004 821',
      email: 'hola@appa-cinema.example',
      pressEmail: 'redaccion@appa-cinema.example',
      address: 'Calle del Cinematógrafo 14, 3.º Izq. — 28014 Madrid, España',
      schedule: 'Lunes a viernes, de 10:00 a 18:00 (CET)',
    },
}

export const termsData: TRouteData = {
    routeName: 'Términos y Condiciones · Política de Privacidad',
    heroTitle: 'Términos, Condiciones y Privacidad',
    eyebrow: 'Legal',
    lead: 'Condiciones de uso, propiedad intelectual y tratamiento de datos del portal de APPA.',
    paragraphs: [
      'Última actualización: diciembre de 2026. Este documento resume las condiciones de uso del portal, la política de propiedad intelectual y el tratamiento de datos personales de la Asociación APPA.',
    ],
    sections: [
      {
        title: '1. Objeto y aceptación de los Términos de Uso',
        paragraphs: [
          'El presente portal web, editado por la Asociación Europea de Profesionales del Audiovisual y las Artes (APPA), tiene carácter informativo, editorial y comunitario. El acceso y navegación por el sitio implican la aceptación plena de estas condiciones generales de uso, destinadas a garantizar un entorno respetuoso, transparente y libre de usos comerciales no autorizados.',
        ],
      },
      {
        title: '2. Propiedad intelectual y derechos de autoría',
        paragraphs: [
          'Todos los artículos periodísticos, fotografías, diseños gráficos, ensayos visuales, marcas y códigos fuente publicados en este sitio web pertenecen a la Asociación APPA o a sus respectivas autoras y socias colaboradoras. Queda prohibida la reproducción total o parcial, distribución o transformación de los contenidos sin autorización expresa por escrito, salvo cita editorial debidamente atribuida.',
        ],
      },
      {
        title: '3. Uso del directorio de socias y responsabilidades',
        paragraphs: [
          'Los datos profesionales mostrados en la sección «Encuéntranos» tienen como única finalidad fomentar la colaboración artística y técnica dentro del sector audiovisual. Queda estrictamente prohibida la recopilación automatizada de direcciones de correo o perfiles con fines publicitarios, de spam o ajenos a la actividad cultural.',
        ],
      },
      {
        title: '4. Política de Privacidad y tratamiento de datos',
        paragraphs: [
          'De conformidad con el Reglamento General de Protección de Datos (RGPD) europeo, los datos personales facilitados a través de formularios de contacto o solicitudes de adhesión se tratan únicamente para gestionar tu consulta, tu membresía o el envío del boletín editorial dominical cuando hayas dado tu consentimiento explícito.',
        ],
      },
      {
        title: '5. Conservación, cookies y derechos de las personas usuarias',
        paragraphs: [
          'APPA no vende ni cede datos personales a terceros ni utiliza rastreadores publicitarios invasivos; únicamente empleamos cookies técnicas esenciales para el correcto funcionamiento de la sesión y la accesibilidad del sitio. Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, oposición y portabilidad escribiendo a hola@appa-cinema.example.',
        ],
      },
    ],
}

export const authData: Record<"acceso" | "registro", TAuthPageData> = {
  acceso: {
    routeName: 'Acceso socias',
    heroTitle: 'Iniciar sesión',
    eyebrow: 'Área privada',
    lead: 'Accede a tu perfil del directorio y gestiona tu visibilidad pública en APPA.',
    paragraphs: [
      'Este espacio está reservado a las socias de APPA. Desde aquí podrás consultar y editar tu perfil del directorio, gestionar tu visibilidad pública y acceder a los recursos internos de la asociación.',
      'Introduce el correo electrónico y la contraseña asociados a tu membresía. Si todavía no formas parte de la red, puedes solicitar tu alta desde la página de registro.',
    ],
    note: 'El formulario de acceso se activará cuando el backend de autenticación esté conectado.',
    cta: {
      label: 'Solicitar el alta',
      url: '/registro',
    },
  },
  registro: {
    routeName: 'Registro socias',
    heroTitle: 'Hazte socia',
    eyebrow: 'Membresía',
    lead: 'Forma parte de una red europea de profesionales del audiovisual independiente.',
    paragraphs: [
      'Formar parte de APPA significa integrarte en una red europea de profesionales del audiovisual comprometidas con el cine independiente, la cultura visual y el periodismo cinematográfico.',
      'El alta permite crear un perfil profesional en el directorio, definir tu especialidad y decidir qué información compartes públicamente con el resto de la comunidad.',
    ],
    note: 'El formulario de registro se activará cuando el backend de autenticación esté conectado.',
    cta: {
      label: 'Ya soy socia',
      url: '/acceso',
    },
  },
}

export const websiteData: TWebsiteData = {
  title: 'APPA — Portal Editorial y Comunidad Audiovisual',
  brand_name: 'APPA',
  brand_logo: logo,
  route_names: ['home', 'about', 'socias', 'contact', 'terms-conditions'],
  navRoutes,
  guestRoutes,
  userRoutes,
  footerRoutes,
  authData,
  notFoundData: {
    title: 'Página no encontrada',
    message: 'La página que buscas no existe o ha cambiado de dirección. Puedes volver al inicio o consultar el directorio de socias.',
    cta: {
      label: 'Volver al inicio',
      url: '/',
    },
  },
  routesData: {
    'home': homeData,
    'about': aboutData,
    'socias': sociasRouteData,
    'contact': contactData,
    'terms-conditions': termsData,
  },
};

export default websiteData;
