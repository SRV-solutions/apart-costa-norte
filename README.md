# Web de Apart Costa Norte

Página del apart de Federación, Entre Ríos. React 18 y Vite, sin servidor: las consultas salen por WhatsApp con el
mensaje ya armado.

## Verla en la computadora

    npm install
    npm run dev -- --port 3490

Y abrir http://localhost:3490. En PowerShell, `npx vite --port 3490`.

`npm test` corre las pruebas, `npm run lint` revisa el código y `npm run build` deja la web lista en `dist/`.

## Publicación

Está en https://apartcostanorte.wearesrv.com, en Netlify (sitio `apart-costa-norte`, equipo SRV). Cada cambio que se sube
a `main` se publica solo.

## Dónde cambiar cada cosa

- Textos, teléfonos, unidades, servicios, meses de piscina climatizada y preguntas: `src/datos/apart.js`.
- Tarifas, precio de adicionales y reseñas, hoy **de ejemplo**: `src/datos/ejemplos.js`. Se ven solo
  con `npm run dev`; en la web publicada no aparecen hasta que tengan `ejemplo: false`.
- Marca nueva: colores y tipografías en las primeras líneas de `src/estilos.css` (las fuentes se cargan en
  `src/main.jsx`), logo en `src/componentes/Logo.jsx` y `public/logo.svg`.
- Cuentas de fechas y mensaje de WhatsApp: `src/datos/consulta.js`.
- Colores y diseño: `src/estilos.css`.
- Fotos: `public/fotos`. Las de portada, piscina y paseos tienen además una versión `-chica` para el celular.
- Título y vista previa al compartir: `index.html`. Ahí está también el dominio.

Lo que falta confirmar con el apart está en `docs/pendientes.md`.
