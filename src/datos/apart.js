// Todos los datos del apart que muestra la web. Salen de las placas «Info útil v2» de su Drive (29/12/2026, las
// mismas de Instagram) y, donde no dicen nada, de departamentoscostanorte.com.ar. Lo que falta confirmar está en docs/pendientes.md.
// Las tarifas y todo lo que es de ejemplo está aparte, en ejemplos.js.
export const CONTACTO = {
  whatsapp: "5493456496308",
  whatsappVisible: "+54 9 3456 49-6308",
  whatsapp2: "5493456433670",
  whatsapp2Visible: "+54 9 3456 43-3670",
  telefono: "+543456481090",
  telefonoVisible: "(03456) 48-1090",
  email: "apartcostanorte@gmail.com",
  direccion: "Antártida Argentina 584, Federación, Entre Ríos",
  mapa: "https://www.google.com/maps/search/?api=1&query=Apart+Costa+Norte+Ant%C3%A1rtida+Argentina+584+Federaci%C3%B3n+Entre+R%C3%ADos",
  instagram: "https://www.instagram.com/apartcostanorte/",
  facebook: "https://www.facebook.com/bungalows.costanorte",
};

export const NOCHES_MINIMAS = 2;
export const PERSONAS_MAXIMAS = 6;

export const SECCIONES = [
  ["unidades", "Unidades"],
  ["piscina", "Piscina"],
  ["ubicacion", "Ubicación"],
  ["info", "Info útil"],
];

// Fotos: [archivo, qué se ve, ancho en píxeles si no es 1200]
export const UNIDADES = [
  {
    id: "monoambiente",
    nombre: "Monoambiente",
    max: 5,
    capacidad: "De 2 a 5 personas",
    texto: "Un solo ambiente amplio, con mesa para comer adentro. Hay monoambientes para 2 o 3 personas y otros más grandes, para 4 o 5.",
    fotos: [
      ["mono-1", "Monoambiente con mesa, sillas y cama junto al ventanal", 800],
      ["mono-2", "Cama matrimonial y cama individual", 800],
      ["mono-3", "Vista general, con heladera, televisor y mesa", 800],
      ["mono-4", "Heladera, microondas, pava eléctrica y mesada", 800],
      ["mono-5", "Comedor del monoambiente grande", 800],
      ["mono-6", "Cama matrimonial con mesas de luz", 800],
      ["mono-7", "Baño privado", 800],
    ],
  },
  {
    id: "dos-ambientes",
    nombre: "Dos ambientes",
    max: 4,
    capacidad: "Hasta 4 personas",
    texto: "Dormitorio con cama matrimonial, separado del estar. Para familias o para quien quiere dormir aparte.",
    fotos: [
      ["dos-1", "Dormitorio con cama matrimonial y toallas"],
      ["dos-2", "Dormitorio con respaldo de madera"],
      ["dos-3", "Baño privado"],
      ["dos-4", "Estar con mesa y cama individual"],
    ],
  },
  {
    id: "duplex",
    nombre: "Dúplex",
    max: 6,
    capacidad: "Hasta 6 personas",
    texto: "Dos plantas, dos entradas independientes, dos aires y dos televisores. El más cómodo para ir en grupo.",
    fotos: [
      ["duplex-1", "Dormitorio de la planta alta con techo de madera"],
      ["duplex-2", "Cama matrimonial, televisor y salida al balcón"],
      ["duplex-3", "Planta baja con cama individual y escalera"],
      ["duplex-4", "Estar de la planta alta con mesa, banquetas y otra cama"],
      ["duplex-5", "Cama del estar, junto al ventanal"],
      ["duplex-6", "Heladera, microondas, horno eléctrico y mesada"],
      ["duplex-7", "Uno de los baños"],
      ["duplex-8", "Balcón a la calle"],
    ],
  },
];

export const INCLUIDO = [
  "Aire frío-calor",
  "Wi-Fi",
  "Televisor",
  "Heladera",
  "Microondas y pava eléctrica",
  "Vajilla básica",
  "Ropa de cama y toallas",
  "Baño privado",
  "Piscina, jardín y reposeras",
  "Limpieza, con repaso cada 3 días",
];

export const OPCIONALES = [
  { id: "desayuno", nombre: "Desayuno completo", texto: "A pedido: facturas, pan, bizcochitos, fiambre, queso, mermeladas e infusiones. $12.000 por persona y por día." },
  { id: "jacuzzi", nombre: "Jacuzzi climatizado", texto: "Por turnos, con reserva previa." },
  { id: "mascota", nombre: "Viajar con mascota", texto: "Con aviso y confirmación previa. Tiene un adicional." },
];

// Meses (1 a 12) con la piscina climatizada: «climatizada mayo–sep»
export const MESES_CLIMATIZADA = [5, 6, 7, 8, 9];

export const ESPACIOS = [
  { video: "piscina-sol", texto: "Reposeras al sol, entre palmeras", alt: "Piscina con reposeras, sombrilla y palmeras" },
  { foto: "jacuzzi", texto: "Jacuzzi climatizado, por turnos", alt: "Jacuzzi al aire libre frente al jardín, con un plato de frutas en el borde" },
  { video: "jardin", texto: "Jardín con sombra y lugar para sentarse", alt: "Jardín con palmeras y banco, visto desde la galería de arriba" },
  { foto: "piscina", texto: "Piscina con escalones", alt: "Piscina con escalones, rodeada de palmeras" },
];

// Metros desde el apart; una cuadra se cuenta como 100 m
export const DISTANCIAS = [
  { metros: 0, nombre: "Apart Costa Norte", texto: "Antártida Argentina 584" },
  { metros: 50, nombre: "Termas de Federación", texto: "A 50 metros" },
  { metros: 100, nombre: "Lago Salto Grande", texto: "A 1 cuadra" },
  { metros: 300, nombre: "Terminal de ómnibus", texto: "A 3 cuadras" },
];

export const PASEOS = [
  { nombre: "Parque termal", texto: "Agua que sale a más de 40 grados desde 1.260 metros de profundidad. También tiene un sector acuático.", foto: "parque-termal", alt: "Pileta y palmeras del parque termal de Federación" },
  { nombre: "Costanera y playas del lago", texto: "Arena, sombra y guardavidas en el centro de la ciudad, sobre el lago Salto Grande.", video: "lago", alt: "Costanera del lago Salto Grande al atardecer" },
];

export const INFO = [
  ["¿Cuál es la estadía mínima?", "Dos noches, en todas las unidades."],
  ["¿Cómo reservo?", "Con una seña del 50 %. Desde que te la confirmamos, quedan fijas tu fecha y tu tarifa."],
  ["¿Cómo puedo pagar?", "Por transferencia, depósito o tarjeta, en 3 cuotas sin interés."],
  ["¿Cuáles son los horarios?", "Entrás desde las 12 del mediodía y la salida es hasta las 9 de la mañana."],
  ["¿Puedo cocinar en la unidad?", "Las unidades no tienen cocina. Sí tienen heladera, microondas, pava eléctrica y vajilla básica para resolver desayunos y comidas simples."],
  ["¿Tienen cochera?", "No tenemos cochera propia dentro del complejo."],
  ["¿Puedo ir con mi mascota?", "Sí, con aviso y confirmación previa. Tiene un adicional y cada huésped responde por los daños."],
];
