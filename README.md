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

**Foto al compartir.** Después del primer despliegue, Cloudflare da la dirección final. Cargarla con `https://` en
`NEXT_PUBLIC_SITE_URL` y volver a compilar. Si se usa GitHub, va en Settings > Build > Variables de compilación
(no en las variables del Worker, que acá no se leen). Desde la computadora, va en `.env.production.local`.

La web tiene `noindex`: cualquiera con el enlace la ve, pero pide a los buscadores que no la muestren.
Para sacarlo, borrar `robots` en `src/app/layout.tsx`.

## Dónde está cada cosa

- `src/app/page.tsx`: secciones y textos.
- `src/data/sitio.ts`: WhatsApp, mapa, galería y preguntas frecuentes.
- `src/components/Consulta.tsx`: calendario y formulario.
- `src/lib/whatsapp.ts`: mensaje que se arma para WhatsApp.
- `src/lib/zentt.ts`: campos y llamadas de Zentt. Hoy no se envía nada.
- `wrangler.jsonc` y `public/_headers`: configuración de Cloudflare.
- `npm run fotos`: regenera los WebP desde `../info/fotos` (los originales no están en este repositorio).

## Conectar con Zentt

1. Crear las cinco cabañas en el panel y completar las variables de `.env.example`.
2. Sumar al formulario email, teléfono y la elección de cabaña: Zentt los exige y reserva de a una cabaña.
3. En `Consulta.tsx`, bloquear lo que devuelva `getFechasOcupadas()` y enviar `armarReserva()` con `createReserva()`.
4. Quitar el aviso de calendario demostrativo.

`check_out` es el día de salida, igual que en La Norita. Las llamadas todavía no se probaron contra el servidor de Zentt.
