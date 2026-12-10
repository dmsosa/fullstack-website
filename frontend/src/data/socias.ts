const imageModules = import.meta.glob<string>(
  '../assets/img/socias/*.{webp,png,jpg,jpeg}',
  { eager: true, import: 'default' }
);

// 2. Helper to look up an image by filename
const getSociaImage = (filename: string): string => {
  const path = `../assets/img/socias/${filename}`;
  return imageModules[path] ?? '../assets/img/socias/placeholder.webp';
};

export interface TSocia {
  id: string;
  nombre: string;
  especialidad: string;
  categoria: 'Dirección' | 'Fotografía' | 'Montaje' | 'Guion' | 'Producción' | 'Sonido' | 'Arte y Comisariado';
  ciudad: string;
  pais: string;
  disponible: boolean;
  bio: string;
  proyectosDestacados: string[];
  imageUrl: string;
  emailContacto: string;
  portfolioUrl?: string;
}
export type PublicSocia = {
  id: string;
  nombre: string;
  imageUrl: string;
  especialidad: string;
  bio: string;
  portfolioUrl?: string;
};

export type SociaDTO = PublicSocia;

export type SociaUser = {
  name: string;
  email: string;
  password: string;
  id: string;
  bio: string;
  role: string;
  specialty: string;
  portfolio: string[];
};
// These credentials are placeholders for local demonstrations, never real account secrets.
export const demoSociaUsers: SociaUser[] = [
  {
    id: "demo-socia-001",
    name: "Cuenta de demostración",
    email: "demo@example.com",
    password: "demo-only-not-a-real-password",
    bio: "Perfil ficticio para probar la estructura de datos.",
    role: "socia",
    specialty: "Producción audiovisual",
    portfolio: ["https://example.com/portfolio/demo"],
  },
];

export const sociasData: TSocia[] = [
  {
    id: 'socia-01',
    nombre: 'Clara Valdés',
    especialidad: 'Producción Ejecutiva y Coproducción Europea',
    categoria: 'Producción',
    ciudad: 'Madrid',
    pais: 'España',
    disponible: true,
    bio: 'Productora especializada en cine de no ficción y coproducciones ibero-europeas. Acompaña proyectos desde el desarrollo en laboratorios hasta su estreno en festivales internacionales.',
    proyectosDestacados: ['La arquitectura del silencio (2025)', 'Cartas desde Lisboa (2023)'],
    imageUrl: getSociaImage('clara-valdes.webp'),
    emailContacto: 'clara.valdes@appa-cinema.example',
    portfolioUrl: 'https://appa-cinema.example/socias/clara-valdes',
  },
  {
    id: 'socia-02',
    nombre: 'Anna Kowalski',
    especialidad: 'Dirección de Fotografía (16mm / Digital)',
    categoria: 'Fotografía',
    ciudad: 'Varsovia',
    pais: 'Polonia',
    disponible: true,
    bio: 'Directora de fotografía centrada en la luz natural, la textura fotoquímica y el retrato de espacios urbanos en Europa Central.',
    proyectosDestacados: ['Invierno en el Vístula (2024)', 'Hormigón y Niebla (2022)'],
    imageUrl: getSociaImage('anna-kowalski.webp'),
    emailContacto: 'anna.kowalski@appa-cinema.example',
    portfolioUrl: 'https://appa-cinema.example/socias/anna-kowalski',
  },
  {
    id: 'socia-03',
    nombre: 'Nerea Etxebarria',
    especialidad: 'Montaje Narrativo y Ensayo Audiovisual',
    categoria: 'Montaje',
    ciudad: 'Bilbao',
    pais: 'España',
    disponible: false,
    bio: 'Montadora y supervisora de posproducción con amplia trayectoria en documentales de creación, piezas museográficas y archivo fílmico.',
    proyectosDestacados: ['El tiempo suspendido (2025)', 'Archivo Norte (2023)'],
    imageUrl: getSociaImage('nerea-etxebarria.webp'),
    emailContacto: 'nerea.etxebarria@appa-cinema.example',
  },
  {
    id: 'socia-04',
    nombre: 'Elena Conti',
    especialidad: 'Comisariado Cinematográfico y Dirección de Arte',
    categoria: 'Arte y Comisariado',
    ciudad: 'Bolonia',
    pais: 'Italia',
    disponible: true,
    bio: 'Programadora de ciclos de cine europeo, restauradora y diseñadora de espacios expositivos vinculados a la imagen en movimiento.',
    proyectosDestacados: ['Retrospectiva Luz del Sur (2024)', 'Cinemateca Abierta (2023)'],
    imageUrl: getSociaImage('elena-conti.webp'),
    emailContacto: 'elena.conti@appa-cinema.example',
    portfolioUrl: 'https://appa-cinema.example/socias/elena-conti',
  },
  {
    id: 'socia-05',
    nombre: 'Camille Laurent',
    especialidad: 'Guion de Largometraje y Crítica Cultural',
    categoria: 'Guion',
    ciudad: 'Lyon',
    pais: 'Francia',
    disponible: true,
    bio: 'Guionista y periodista cinematográfica. Investiga las intersecciones entre la memoria obrera, la arquitectura moderna y el cine de autor.',
    proyectosDestacados: ['Las horas claras (2025)', 'Cuadernos de Ródano (2022)'],
    imageUrl: getSociaImage('camille-laurent.webp'),
    emailContacto: 'camille.laurent@appa-cinema.example',
  },
  {
    id: 'socia-06',
    nombre: 'Marisse Teron',
    especialidad: 'Diseño Sonoro y Grabación de Campo',
    categoria: 'Sonido',
    ciudad: 'Berlín',
    pais: 'Alemania',
    disponible: true,
    bio: 'Diseñadora de sonido enfocada en paisajes acústicos urbanos, mezclas inmersivas para salas independientes y cine experimental.',
    proyectosDestacados: ['Frecuencias de Spree (2024)', 'Eco en la sala 4 (2023)'],
    imageUrl: getSociaImage('marisse-teron.webp'),
    emailContacto: 'marisse.teron@appa-cinema.example',
  },
  {
    id: 'socia-07',
    nombre: 'Sofía Lindqvist',
    especialidad: 'Dirección de Cine Documental y No Ficción',
    categoria: 'Dirección',
    ciudad: 'Estocolmo',
    pais: 'Suecia',
    disponible: true,
    bio: 'Realizadora enfocada en retratos íntimos de comunidades costeras y en la relación entre el urbanismo nórdico y la vida cotidiana.',
    proyectosDestacados: ['Mareas de acero (2025)', 'La luz de noviembre (2023)'],
    imageUrl: getSociaImage('sofia-lindqvist.webp'),
    emailContacto: 'sofia.lindqvist@appa-cinema.example',
    portfolioUrl: 'https://appa-cinema.example/socias/sofia-lindqvist',
  },
  {
    id: 'socia-08',
    nombre: 'Inês Ferreira',
    especialidad: 'Guion Documental y Periodismo Audiovisual',
    categoria: 'Guion',
    ciudad: 'Oporto',
    pais: 'Portugal',
    disponible: true,
    bio: 'Guionista y cronista cultural. Desarrolla narrativas pausadas sobre patrimonio arquitectónico, prensa independiente y memoria atlántica.',
    proyectosDestacados: ['Piedra y salitre (2024)', 'Crónicas del Duero (2022)'],
    imageUrl: getSociaImage('ines-ferreira.webp'),
    emailContacto: 'ines.ferreira@appa-cinema.example',
  },
  {
    id: 'socia-09',
    nombre: 'Katrin Hoffmann',
    especialidad: 'Dirección de Arte y Escenografía Urbana',
    categoria: 'Arte y Comisariado',
    ciudad: 'Hamburgo',
    pais: 'Alemania',
    disponible: false,
    bio: 'Diseñadora espacial y directora de arte especializada en reconstrucciones históricas, arquitectura brutalista y diseño de decorados.',
    proyectosDestacados: ['Estructuras en sombra (2025)', 'Puerto interior (2023)'],
    imageUrl: getSociaImage('katrin-hoffmann.webp'),
    emailContacto: 'katrin.hoffmann@appa-cinema.example',
    portfolioUrl: 'https://appa-cinema.example/socias/katrin-hoffmann',
  },
  {
    id: 'socia-10',
    nombre: 'Agnès Delacroix',
    especialidad: 'Montaje de Archivo y Restauración Fílmica',
    categoria: 'Montaje',
    ciudad: 'París',
    pais: 'Francia',
    disponible: true,
    bio: 'Montadora especializada en metraje encontrado y preservación de cine mudo europeo, combinando técnicas analógicas y digitales.',
    proyectosDestacados: ['Bobinas perdidas (2024)', 'Diarios de 1968 (2021)'],
    imageUrl: getSociaImage('agnes-delacroix.webp'),
    emailContacto: 'agnes.delacroix@appa-cinema.example',
  },
  {
    id: 'socia-11',
    nombre: 'Beatriz Almeida',
    especialidad: 'Producción de Campo y Sostenibilidad en Rodajes',
    categoria: 'Producción',
    ciudad: 'Lisboa',
    pais: 'Portugal',
    disponible: true,
    bio: 'Directora de producción comprometida con los rodajes ecológicos, la logística transfronteriza y el impulso a nuevas voces del cine europeo.',
    proyectosDestacados: ['Verano en Alentejo (2025)', 'Ruta Sur (2023)'],
    imageUrl: getSociaImage('beatriz-almeida.webp'),
    emailContacto: 'beatriz.almeida@appa-cinema.example',
    portfolioUrl: 'https://appa-cinema.example/socias/beatriz-almeida',
  },
  {
    id: 'socia-12',
    nombre: 'Maja Novak',
    especialidad: 'Dirección de Fotografía y Colorimetría',
    categoria: 'Fotografía',
    ciudad: 'Praga',
    pais: 'República Checa',
    disponible: false,
    bio: 'Directora de fotografía y colorista con experiencia en cine de cámara, óptica vintage y narrativas visuales en blanco y negro.',
    proyectosDestacados: ['Bruma sobre el Moldava (2024)', 'Planos de invierno (2022)'],
    imageUrl: getSociaImage('maja-novak.webp'),
    emailContacto: 'maja.novak@appa-cinema.example',
  },
  {
    id: 'socia-13',
    nombre: 'Astrid Lindholm',
    especialidad: 'Dirección de Ficción y Cine Ensayo',
    categoria: 'Dirección',
    ciudad: 'Copenhague',
    pais: 'Dinamarca',
    disponible: true,
    bio: 'Cineasta y docente cuya obra explora la soledad contemporánea, los espacios públicos y el ritmo contemplativo en el cine europeo.',
    proyectosDestacados: ['Habitaciones vacías (2025)', 'Estación Norte (2023)'],
    imageUrl: getSociaImage('astrid-lindholm.webp'),
    emailContacto: 'astrid.lindholm@appa-cinema.example',
    portfolioUrl: 'https://appa-cinema.example/socias/astrid-lindholm',
  },
  {
    id: 'socia-14',
    nombre: 'Giulia Ferretti',
    especialidad: 'Sonido Directo y Composición Electroacústica',
    categoria: 'Sonido',
    ciudad: 'Turín',
    pais: 'Italia',
    disponible: true,
    bio: 'Técnica de sonido directo y compositora para cine independiente, interesada en el diálogo entre la voz humana y la arquitectura industrial.',
    proyectosDestacados: ['Fábrica abierta (2024)', 'Silencios de Piamonte (2022)'],
    imageUrl: getSociaImage('giulia-ferretti.webp'),
    emailContacto: 'giulia.ferretti@appa-cinema.example',
  },
  {
    id: 'socia-15',
    nombre: 'Laia Puig',
    especialidad: 'Dirección Cinematográfica y Laboratorios Creativos',
    categoria: 'Dirección',
    ciudad: 'Barcelona',
    pais: 'España',
    disponible: true,
    bio: 'Directora y coordinadora de residencias artísticas. Trabaja en proyectos híbridos entre el documental, la fotografía y la prensa cultural.',
    proyectosDestacados: ['Los márgenes del día (2025)', 'Cuaderno mediterráneo (2023)'],
    imageUrl: getSociaImage('laia-puig.webp'),
    emailContacto: 'laia.puig@appa-cinema.example',
    portfolioUrl: 'https://appa-cinema.example/socias/laia-puig',
  },
  {
    id: 'socia-16',
    nombre: 'Hanna Vermeulen',
    especialidad: 'Producción Internacional y Fondos Europeos',
    categoria: 'Producción',
    ciudad: 'Bruselas',
    pais: 'Bélgica',
    disponible: false,
    bio: 'Productora y asesora financiera especializada en convocatorias de Europa Creativa y alianzas entre productoras independientes.',
    proyectosDestacados: ['Fronteras invisibles (2024)', 'Ciudad de paso (2022)'],
    imageUrl: getSociaImage('hanna-vermeulen.webp'),
    emailContacto: 'hanna.vermeulen@appa-cinema.example',
  },
];

function sociaToDTO(socia: TSocia): SociaDTO {
  const { id, nombre, bio, portfolioUrl, imageUrl, especialidad } = socia;
  return { id, nombre, bio, portfolioUrl, imageUrl, especialidad };
}

export const sociasDTOData = sociasData.map((socia) => sociaToDTO(socia))
export default sociasData;
