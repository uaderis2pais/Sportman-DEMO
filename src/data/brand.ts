import type { CatalogItem, OccasionGuide } from '../types/catalog';

export const BRAND_INFO = {
  name: 'sportsman',
  founded: '1893',
  tagline: 'Indumentaria formal e informal',
  subline: 'Venta y alquiler de trajes',
  instagramHandle: '@sportsman.1893',
  instagramUrl: 'https://www.instagram.com/sportsman.1893/',
  instagramFollowers: '12,8 mil',
  consultationFormUrl: 'https://forms.gle/B229p5oom7k8cRsk8',
  address: '9 de Julio 801, esq. 3 de Febrero',
  city: 'Concepción del Uruguay, Entre Ríos',
  country: 'Argentina',
  phone: '+54 3442 42-7253',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=9+de+Julio+801+Concepcion+del+Uruguay+Entre+Rios',
  hours: [
    { days: 'Lunes a Viernes', time: '9:00 a 13:00 · 16:30 a 20:30 hs' },
    { days: 'Sábados', time: '9:00 a 13:00 · 17:00 a 20:30 hs' },
  ],
} as const;

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'traje-marino-contemporaneo',
    code: 'SP—01',
    name: 'Traje Marino Contemporáneo',
    subtitle: 'Silueta slim en lana fría azul noche',
    category: ['alquiler', 'venta'],
    line: 'Sastrería Formal',
    availability: 'Alquiler & Venta',
    image: '/images/garment-navy-suit.jpg',
    secondaryImage: '/images/store-showroom-bright.jpg',
    imagePosition: 'object-center',
    fabric: 'Lana fría Super 120s · Forro respirable',
    fit: 'Slim arquitectónico de hombro limpio',
    sizes: ['44', '46', '48', '50', '52', '54', '56'],
    colors: [
      { name: 'Azul Noche', hex: '#1B2436' },
      { name: 'Grafito', hex: '#34373B' },
    ],
    description:
      'Nuestro traje insignia de sastrería moderna. Pensado para combinar en clave monocromática con camisa azul profundo y corbata slim, o clásico con camisa blanca de popelina.',
    highlights: [
      'Ajuste sastrero incluido en alquiler y venta',
      'Opción con chaleco a tono y accesorios',
      'Solapa de muesca estilizada de 6,5 cm',
    ],
    occasions: ['Bodas', 'Egresados', 'Eventos Nocturnos'],
    badge: 'Más elegido',
  },
  {
    id: 'traje-gris-perla',
    code: 'SP—02',
    name: 'Traje Gris Perla Sastrero',
    subtitle: 'Caída impecable en tono piedra claro',
    category: ['alquiler', 'venta'],
    line: 'Sastrería Formal',
    availability: 'Alquiler & Venta',
    image: '/images/garment-grey-suit.jpg',
    secondaryImage: '/images/store-showroom-moody.jpg',
    imagePosition: 'object-center',
    fabric: 'Mezcla de lana virgen liviana · Media estación',
    fit: 'Entallado moderno con pantalón recto-slim',
    sizes: ['44', '46', '48', '50', '52', '54', '56'],
    colors: [
      { name: 'Gris Perla', hex: '#8F908E' },
      { name: 'Arena Topo', hex: '#9D9388' },
    ],
    description:
      'Luminoso y versátil, ideal para ceremonias de día, civiles y egresos de primavera-verano. Se eleva con corbata oliva mate y calzado en cuero suela o negro.',
    highlights: [
      'Tejido liviano con recuperación anti-arrugas',
      'Combinable con calzado suela o negro',
      'Toma de medidas personalizada en el local',
    ],
    occasions: ['Civil & Día', 'Egresados', 'Padrinos'],
  },
  {
    id: 'traje-negro-gala',
    code: 'SP—03',
    name: 'Traje Negro Etiqueta',
    subtitle: 'Presencia sobria de corte depurado',
    category: ['alquiler', 'venta'],
    line: 'Etiqueta',
    availability: 'Alquiler & Venta',
    image: '/images/garment-black-tuxedo.jpg',
    secondaryImage: '/images/store-showroom-moody.jpg',
    imagePosition: 'object-center',
    fabric: 'Paño negro profundo de trama cerrada',
    fit: 'Slim tailleur · Doble abertura trasera',
    sizes: ['44', '46', '48', '50', '52', '54', '56', '58'],
    colors: [{ name: 'Negro Azabache', hex: '#141413' }],
    description:
      'Elegancia absoluta sin estridencias. Diseñado para noches de gala, novios y recepciones donde el corte y la caída hablan por sí solos.',
    highlights: [
      'Disponible con corbata slim o moño de seda',
      'Camisería tonal negra o blanca etiqueta',
      'Calzado oxford de cuero para completar el look',
    ],
    occasions: ['Gala', 'Novios', 'Recepciones'],
    badge: 'Etiqueta',
  },
  {
    id: 'conjunto-showroom-egresados',
    code: 'SP—04',
    name: 'Look Completo Egresados',
    subtitle: 'Asesoramiento integral · Traje + camisa + accesorios',
    category: ['alquiler'],
    line: 'Sastrería Formal',
    availability: 'Alquiler',
    image: '/images/store-showroom-bright.jpg',
    secondaryImage: '/images/store-showroom-moody.jpg',
    imagePosition: 'object-top',
    fabric: 'Selección de sastrería contemporánea',
    fit: 'Adaptado a tu contextura y estilo',
    sizes: ['44', '46', '48', '50', '52', '54', '56'],
    colors: [
      { name: 'Azul Marino', hex: '#1F2A40' },
      { name: 'Gris Medio', hex: '#7A7C7E' },
      { name: 'Negro', hex: '#171717' },
    ],
    description:
      'Pensado especialmente para egresados y grupos de amigos: armamos tu conjunto completo con pruebas en nuestro showroom para que el calce sea impecable.',
    highlights: [
      'Reserva anticipada de talle y color asegurado',
      'Prueba final previa a la fecha del evento',
      'Incluye tintorería y ajustes de ruedo y mangas',
    ],
    occasions: ['Egresados', 'Graduaciones', 'Grupos'],
    badge: 'Temporada Egresados',
  },
  {
    id: 'polo-terracota-relax',
    code: 'SP—05',
    name: 'Polo Tejido Terracota & Pantalón Arena',
    subtitle: 'Sastrería relajada para todos los días',
    category: ['informal', 'venta'],
    line: 'Indumentaria Informal',
    availability: 'Venta Exclusiva',
    image: '/images/store-exterior.jpg',
    secondaryImage: '/images/garment-casual-knit.jpg',
    imagePosition: 'object-[50%_45%]',
    fabric: 'Punto fino de algodón peinado + gabardina fluida',
    fit: 'Relaxed fit con caída estructurada',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Terracota', hex: '#8F3E28' },
      { name: 'Taupe Arena', hex: '#9E8D80' },
      { name: 'Crudo', hex: '#ECE8DF' },
    ],
    description:
      'El equilibrio exacto entre comodidad y elegancia urbana. Polo de punto respirable en tono terracota combinado con pantalón fluido de cintura ajustable.',
    highlights: [
      'Algodón de tacto suave y caída liviana',
      'Pantalón de corte recto versátil día/noche',
      'Disponible en nuestro local de 9 de Julio 801',
    ],
    occasions: ['Día a día', 'Salidas', 'Smart Casual'],
    badge: 'Nueva Temporada',
  },
  {
    id: 'capsula-lino-esencial',
    code: 'SP—06',
    name: 'Cápsula Lino & Tejidos Esenciales',
    subtitle: 'Paleta mineral para una elegancia sin esfuerzo',
    category: ['informal', 'venta'],
    line: 'Indumentaria Informal',
    availability: 'Venta Exclusiva',
    image: '/images/garment-casual-knit.jpg',
    secondaryImage: '/images/store-exterior.jpg',
    imagePosition: 'object-center',
    fabric: 'Lino lavado europeo y punto liviano',
    fit: 'Corte contemporáneo holgado',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Óxido', hex: '#9D4F35' },
      { name: 'Piedra', hex: '#C6BEB2' },
      { name: 'Blanco Roto', hex: '#F3F1EC' },
    ],
    description:
      'Prendas nobles pensadas para combinar entre sí. Camisas de lino, tejidos livianos y pantalones neutros que trasladan la precisión de nuestra sastrería al guardarropa informal.',
    highlights: [
      'Fibras naturales seleccionadas',
      'Paleta neutra fácil de combinar',
      'Asesoramiento de talles y conjuntos en tienda',
    ],
    occasions: ['Uso Diario', 'Viajes', 'Atardeceres'],
  },
];

export const RENTAL_STEPS = [
  {
    number: '01',
    title: 'Asesoramiento & Elección',
    description:
      'Te recibimos en el local para definir el estilo, color y silueta ideal según el tipo de evento, horario y tu comodidad.',
  },
  {
    number: '02',
    title: 'Toma de Medidas',
    description:
      'Probamos el traje y registramos con precisión el largo de mangas, cintura y caída del pantalón para lograr un calce a medida.',
  },
  {
    number: '03',
    title: 'Ajuste Sastrero',
    description:
      'Nuestro equipo realiza los ajustes necesarios y prepara cada prenda con planchado de sastrería y control de detalles.',
  },
  {
    number: '04',
    title: 'Retiro Listo para Usar',
    description:
      'Retirás tu conjunto completo en funda protectora, impecable y listo para disfrutar tu noche. La tintorería corre por nuestra cuenta.',
  },
] as const;

export const OCCASION_GUIDES: OccasionGuide[] = [
  {
    id: 'egresados',
    label: 'Egresados',
    title: 'Tu noche de egreso, con calce impecable.',
    subtitle: 'Alquiler y venta con reserva anticipada',
    recommendation:
      'Los cortes slim en azul noche, gris perla o total black con camisa tonal y corbata fina son los más elegidos. Reservando con anticipación asegurás tu talle exacto.',
    palette: [
      { name: 'Azul Noche', hex: '#1B2436' },
      { name: 'Gris Perla', hex: '#8F908E' },
      { name: 'Negro', hex: '#141413' },
      { name: 'Oliva', hex: '#55634C' },
    ],
    leadTime: 'Recomendado: reservar 4 a 8 semanas antes',
    includes: [
      'Saco y pantalón con ajuste sastrero incluido',
      'Asesoramiento en camisa, corbata y calzado',
      'Prueba final la semana del evento',
    ],
    image: '/images/store-showroom-bright.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'bodas',
    label: 'Bodas & Novios',
    title: 'Sastrería atemporal para ceremonias inolvidables.',
    subtitle: 'Novios, padrinos e invitados',
    recommendation:
      'Para celebraciones de día sugerimos tonos grises claros, piedra o azul medio con lino y seda mate. Para noche, azul profundo o negro de etiqueta.',
    palette: [
      { name: 'Gris Piedra', hex: '#94938E' },
      { name: 'Azul Medianoche', hex: '#172030' },
      { name: 'Marfil', hex: '#EFECE6' },
      { name: 'Negro Gala', hex: '#141413' },
    ],
    leadTime: 'Recomendado: agendar 4 a 6 semanas antes',
    includes: [
      'Atención personalizada en showroom privado',
      'Opciones de compra a medida o alquiler premium',
      'Coordinación de paleta para padrinos y cortejo',
    ],
    image: '/images/store-showroom-moody.jpg',
    imagePosition: 'object-top',
  },
  {
    id: 'informal',
    label: 'Smart Casual',
    title: 'Elegancia cotidiana sin rigidez.',
    subtitle: 'Indumentaria informal contemporánea',
    recommendation:
      'Combiná tejidos livianos en tonos tierra, camisas de lino off-white y pantalones sastreros relajados para lograr un perfil sobrio, fresco y actual.',
    palette: [
      { name: 'Terracota', hex: '#8F3E28' },
      { name: 'Arena', hex: '#B4A596' },
      { name: 'Crudo', hex: '#F1EFEA' },
      { name: 'Cacao', hex: '#4B4039' },
    ],
    leadTime: 'Disponible en tienda · Stock permanente renovado',
    includes: [
      'Polos de punto, camisas de lino y sobrecamisas',
      'Pantalones de corte relajado y chinos sastreros',
      'Marroquinería y calzado minimalista',
    ],
    image: '/images/store-exterior.jpg',
    imagePosition: 'object-[50%_40%]',
  },
];

export const HERITAGE_MILESTONES = [
  {
    year: '1893',
    title: 'El Origen',
    text: 'Nace sportsman en Concepción del Uruguay con el oficio clásico de la sastrería masculina y el respeto por los géneros nobles.',
  },
  {
    year: 'XX',
    title: 'Generaciones',
    text: 'Durante más de un siglo vestimos a padres, hijos y nietos en sus momentos más significativos: bodas, ceremonias y egresos.',
  },
  {
    year: 'HOY',
    title: 'Espacio Contemporáneo',
    text: 'Nuestra histórica esquina de 9 de Julio 801 combina fachada patrimonial con un showroom minimalista de líneas limpias y luz cálida.',
  },
] as const;
