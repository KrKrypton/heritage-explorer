# Shell del sitio

Componentes **globales** que envuelven `@cng/ui` con datos del proyecto.

| Archivo | Rol |
|---------|-----|
| `Header.astro` | Nav principal — importa `lib/navigation.mjs` + `lib/assets.mjs` |
| `Footer.astro` | Pie — importa `lib/site.mjs` + `lib/navigation.mjs` |

**No** poner aquí bloques de página (hero, grids). Esos van en `sections/`.

Documentación: motor `docs/CNG-WEB-SHELL.md`
