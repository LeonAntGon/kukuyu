# Cabañas Kukuyú, web de muestra

Next.js con React. Se compila como sitio estático.

## Verla

```bash
npm install
npm run dev      # http://localhost:3000
```

Versión final: `npm run build` genera la carpeta `out`, y `npm start` la sirve.

## Dónde está cada cosa

- `src/app/page.tsx`: secciones y textos.
- `src/data/sitio.ts`: WhatsApp, mapa, galería y preguntas frecuentes.
- `src/components/Consulta.tsx`: calendario y formulario.
- `src/lib/whatsapp.ts`: mensaje que se arma para WhatsApp.
- `src/lib/zentt.ts`: campos y llamadas de Zentt. Hoy no se envía nada.
- `npm run fotos`: regenera los WebP desde `../info/fotos` (los originales no están en este repositorio).

## Antes de publicar

1. Definir `NEXT_PUBLIC_SITE_URL` con la dirección final. Sin eso no aparece la foto al compartir.
2. Sacar `robots` de `src/app/layout.tsx` cuando deje de ser una muestra (hoy es `noindex`).

## Conectar con Zentt

1. Crear las cinco cabañas en el panel y completar las variables de `.env.example`.
2. Sumar al formulario email, teléfono y la elección de cabaña: Zentt los exige y reserva de a una cabaña.
3. En `Consulta.tsx`, bloquear lo que devuelva `getFechasOcupadas()` y enviar `armarReserva()` con `createReserva()`.
4. Quitar el aviso de calendario demostrativo.

`check_out` es el día de salida, igual que en La Norita. Las llamadas todavía no se probaron contra el servidor de Zentt.
