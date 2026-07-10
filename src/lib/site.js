/** CulturApp — migrado desde CulturApp/CulturApp_Base */

export const SITE = { name: 'CulturApp', url: 'https://culturapp.example.com', logo: '/img/LogoApp.png' };

export const CATEGORIES = [
  { id: 1, slug: 'patrimonio', title: 'Patrimonio', image: '/img/Categoria1.svg' },
  { id: 2, slug: 'arte', title: 'Arte', image: '/img/Categoria2.svg' },
  { id: 3, slug: 'historia', title: 'Historia', image: '/img/Categoria3.svg' },
  { id: 4, slug: 'gastronomia', title: 'Gastronomía', image: '/img/Categoria4.svg' },
  { id: 5, slug: 'musica', title: 'Música', image: '/img/Categoria5.svg' },
];

export const SLIDES = [
  '/img/Slide-1.jpeg', '/img/Slide-2.jpeg', '/img/Slide-3.jpeg',
  '/img/Slide-4.jpeg', '/img/Slide-5.jpeg',
];

/**
 * Catálogo demo — espejo local del schema Supabase (categories/sites/translations).
 * Si Supabase está configurado (PUBLIC_SUPABASE_URL), los scripts cliente
 * pueden reemplazar estos datos; el sitio funciona sin backend.
 */
export const SITES = [
  {
    slug: 'casa-de-la-cultura',
    category: 'patrimonio',
    image: '/img/site1.jpeg',
    model: '/models/Iglesia.glb',
    featured: true,
    name: { es: 'Casa de la Cultura', en: 'House of Culture' },
    description: {
      es: 'Edificio patrimonial del siglo XIX que alberga exposiciones, talleres y el archivo histórico municipal.',
      en: '19th-century heritage building hosting exhibitions, workshops and the municipal historical archive.',
    },
  },
  {
    slug: 'malecon-artesanal',
    category: 'arte',
    image: '/img/site2.png',
    model: '/models/Resguardo.glb',
    featured: true,
    name: { es: 'Malecón Artesanal', en: 'Artisan Boardwalk' },
    description: {
      es: 'Paseo costero con talleres de artesanos locales: tejidos, cerámica y talla en madera.',
      en: 'Coastal promenade with local artisan workshops: weaving, pottery and wood carving.',
    },
  },
  {
    slug: 'museo-historico',
    category: 'historia',
    image: '/img/site3.png',
    model: '/models/Aduana.glb',
    featured: false,
    name: { es: 'Museo Histórico', en: 'History Museum' },
    description: {
      es: 'Colección permanente sobre los pueblos originarios de la región y la época colonial.',
      en: 'Permanent collection on the region\u2019s indigenous peoples and the colonial era.',
    },
  },
];

export function getSite(slug) {
  return SITES.find((s) => s.slug === slug) ?? null;
}
