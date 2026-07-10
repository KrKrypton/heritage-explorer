# heritage-explorer

Explorador de patrimonio cultural (Santa Marta): catálogo bilingüe, detalle de sitios, visor 3D y ruta AR (WebXR).

Extraído de `culturapp` (CNG) para portafolio. Usa Supabase para auth y catálogo.

## Stack

- Astro + CSS vanilla
- Supabase (schema en `supabase/migrations/`)
- Three.js / WebXR (páginas `sitio/`, `ar/`)

## Uso

```bash
cp .env.example .env   # configurar Supabase
npm install && npm run dev
# Aplicar migraciones SQL en tu proyecto Supabase
```

## Licencia

MIT
