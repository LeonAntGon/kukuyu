# Cabañas Kukuyú, web de muestra

Next.js con React. Se compila como sitio estático y se publica en Cloudflare.

## Verla

```bash
npm install
npm run dev      # http://localhost:3000
```

Para verla igual que en Cloudflare: `npm run build` y después `npm start` (http://localhost:8787).

## Subirla a Cloudflare

**Desde GitHub (se actualiza sola con cada push).** En Cloudflare: Workers & Pages, crear, importar el repositorio `kukuyu`.

| Campo | Valor |
|---|---|
| Nombre del proyecto | `kukuyu` (igual que en `wrangler.jsonc`) |
| Rama de producción | `main` |
| Comando de compilación | `npm run build` |
| Comando de despliegue | `npx wrangler deploy` |

**Desde la computadora.** `npx wrangler login` una vez, y después `npm run deploy`.

**Foto al compartir.** Sale con la dirección actual, https://kukuyu.leotuc.workers.dev, que está en `src/app/layout.tsx`.
Si la web pasa a un dominio propio, cambiarla ahí, o cargarla con `https://` en `NEXT_PUBLIC_SITE_URL`, y volver a compilar. Si se usa GitHub, va en Settings > Build > Variables de compilación
(no en las variables del Worker, que acá no se leen). Desde la computadora, va en `.env.production.local`.

La web tiene `noindex`: cualquiera con el enlace la ve, pero pide a los buscadores que no la muestren.
Para sacarlo, borrar `robots` en `src/app/layout.tsx`.

## Dónde está cada cosa

- `src/data/cabanas.ts`: **las cinco cabañas**: nombre, dirección y fotos. Ver abajo.
- `src/app/page.tsx` y `src/app/cabanas/[slug]/page.tsx`: portada y página de cada cabaña.
- `src/data/sitio.ts`: WhatsApp, mapa, galería y preguntas frecuentes.
- `src/components/Consulta.tsx`: calendario y formulario, con los campos de La Norita.
- `src/lib/whatsapp.ts`: mensaje que se arma para WhatsApp.
- `src/lib/zentt.ts`: disponibilidad y reservas de Zentt.
- `wrangler.jsonc` y `public/_headers`: configuración de Cloudflare.
- `npm run fotos`: regenera los WebP desde `../info/fotos` (los originales no están en este repositorio).
- `npm run og`: regenera `public/og.jpg`, la imagen para compartir, desde `scripts/og.html`.

## Corregir las cabañas

Los nombres ("Cabaña 1" a "Cabaña 5") y el reparto de fotos son provisorios. En `src/data/cabanas.ts`:

1. Cambiar `nombre` y, si hace falta, `slug`, que forma la dirección de la página.
2. Poner las fotos propias en `fotos`. La primera es el frente y con cinco el mosaico queda parejo.
3. Pasar `fotosDeReferencia` a `false` para sacar la aclaración.
4. Si cambia un frente, actualizar `scripts/og.html` y correr `npm run og`.

## Conectar con Zentt

1. Dar de alta el negocio y las cinco cabañas en el panel, con el mismo `slug` que en `src/data/cabanas.ts`.
2. Definir `NEXT_PUBLIC_ZENTT_PUBLIC_SLUG` (en Cloudflare, como variable de compilación) y volver a compilar.
3. Autorizar la dirección de la web en el CORS del backend de Zentt.

Con eso el calendario muestra las fechas ocupadas y el formulario crea la solicitud en Zentt. Si Zentt no responde,
la consulta sigue saliendo por WhatsApp. La capacidad (4) está en `src/data/sitio.ts`, no se lee de Zentt.
La web no muestra precios, aunque Zentt los tenga cargados.
