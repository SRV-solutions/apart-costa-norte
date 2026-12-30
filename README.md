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
- Logo: `src/componentes/Logo.jsx`; el símbolo solo, en `public/logo.svg`. Íconos de la marca:
  `src/componentes/IconoMarca.jsx`. Las fuentes se cargan en `src/main.jsx`.
- Cuentas de fechas y mensaje de WhatsApp: `src/datos/consulta.js`.
- Colores y tipografías, en modo claro y oscuro: `src/estilos/tema.css`. El resto del diseño, por sección, en
  `src/estilos/`.
- Fotos: `public/fotos`. Cada una tiene además una versión `-chica` (640 px) para el celular.
- Videos: `public/videos`, cortos, sin sonido y de menos de 1 MB, cada uno con su imagen fija del mismo nombre.
- Título y vista previa al compartir: `index.html`. Ahí está también el dominio.

Lo que falta confirmar con el apart está en `docs/pendientes.md`.
