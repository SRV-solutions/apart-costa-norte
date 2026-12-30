// Todos los datos del apart que muestra la web. Salen del brief de Maiten Eizaga (29/12/2026) y, donde no dice nada, de las
// placas «Info útil v2» de su Drive. Lo que falta confirmar está en docs/pendientes.md.
// Pedido del apart: la web no lleva precios, ni reseñas que no sean reales.
export const CONTACTO = {
  whatsapp: "5493456496308",
  whatsappVisible: "+54 9 3456 49-6308",
  email: "apartcostanorte@gmail.com",
  direccion: "Antártida Argentina 584, Federación, Entre Ríos",
  instagram: "https://www.instagram.com/apartcostanorte/",
};

export const SALUDO = "Hola! Vi la web de Apart Costa Norte y quiero consultar disponibilidad";

// La ficha de Google todavía se llama «Bungalows Costa Norte»
export const MAPA = {
  link: "https://maps.google.com/?cid=12787301189434431491",
  incrustado: "https://maps.google.com/maps?cid=12787301189434431491&hl=es&z=16&output=embed",
};

// Puntuaciones leídas en cada sitio el 29/12/2026: cambian, hay que actualizarlas a mano
export const BOOKING = {
  sitio: "Booking",
  puntaje: "9,4",
  sobre: 10,
  cantidad: "40 comentarios",
  link: "https://www.booking.com/hotel/ar/apart-costa-norte.es.html",
};

export const RESENAS = [BOOKING, { sitio: "Google", puntaje: "4,1", sobre: 5, cantidad: "143 reseñas", link: MAPA.link }];

export const NOCHES_MINIMAS = 2;
export const PERSONAS_MAXIMAS = 6;

export const SECCIONES = [
  ["unidades", "Unidades"],
  ["piscina", "Piscina"],
  ["ubicacion", "Ubicación"],
  ["reservas", "Reservas"],
  ["info", "Info útil"],
];

// Las 12 unidades, para 44 personas en total
export const UNIDADES = [
  { id: "matrimonial", nombre: "Matrimonial", cantidad: 1, max: 2, detalle: "Monoambiente" },
  { id: "triple", nombre: "Triple", cantidad: 5, max: 3, detalle: "También en dos ambientes" },
  { id: "cuadruple", nombre: "Cuádruple", cantidad: 4, max: 4 },
  { id: "quintuple", nombre: "Quíntuple", cantidad: 1, max: 5 },
  { id: "sextuple", nombre: "Séxtuple", cantidad: 1, max: 6, detalle: "Dúplex" },
];

// Las que tienen fotos: dos ambientes y dúplex, del Drive; triple y cuádruple, de la ficha del apart en Booking, que dice
// de qué unidad es cada una. `unidad` es la que queda elegida al consultar.
// Fotos: [archivo, qué se ve, ancho en píxeles si no es 1200]
export const AMBIENTES = [
  {
    id: "triple",
    unidad: "triple",
    nombre: "Triple",
    texto: "Cama matrimonial, otra individual y mesa para comer. Hay en planta baja y también con techo de madera a la vista.",
    fotos: [
      ["triple-1", "Triple en planta baja: cama matrimonial con toallas"],
      ["triple-2", "Triple en planta baja: cama individual, mesa y horno eléctrico"],
      ["triple-3", "Triple en planta baja: heladera, mesada, pava y horno eléctricos", 629],
      ["triple-4", "Triple con techo de madera: cama matrimonial", 629],
      ["triple-5", "Triple con techo de madera: mesa, televisor y aire acondicionado", 629],
      ["triple-6", "Triple con techo de madera: cama individual, heladera y microondas", 629],
    ],
  },
  {
    id: "dos-ambientes",
    unidad: "triple",
    nombre: "Dos ambientes",
    texto: "Dormitorio con cama matrimonial, separado del estar con cama individual y mesa. Para tres personas.",
    fotos: [
      ["dos-1", "Dormitorio con cama matrimonial, respaldo de madera y toallas"],
      ["dos-4", "Estar con mesa y cama individual"],
      ["dos-2", "Mesa para comer, junto al ventanal"],
      ["dos-5", "Heladera, microondas, pava eléctrica y mesada"],
      ["dos-3", "Baño privado"],
    ],
  },
  {
    id: "cuadruple",
    unidad: "cuadruple",
    nombre: "Cuádruple",
    texto: "Dormitorio con cama matrimonial y cocina aparte, con anafe y horno eléctrico. Para cuatro personas.",
    fotos: [
      ["cuadruple-1", "Cama matrimonial con mesas de luz y toallas", 629],
      ["cuadruple-2", "Cocina con anafe, horno eléctrico y heladera", 629],
      ["cuadruple-3", "Mesa para comer y paso a la otra habitación", 629],
      ["cuadruple-4", "Microondas, pava eléctrica y cafetera", 629],
    ],
  },
  {
    id: "duplex",
    unidad: "sextuple",
    nombre: "Dúplex",
    texto: "Dos plantas, dos baños y balcón a la calle. El más cómodo para ir en grupo, hasta seis personas.",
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
  "Ventilador",
  "Televisor",
  "Wi-Fi",
  "Heladera",
  "Microondas",
  "Pava eléctrica",
  "Vajilla y utensilios",
  "Sommiers",
  "Ropa de cama y toallas",
  "Baño privado",
  "Limpieza cada 3 días",
];

export const EQUIPAMIENTO_VARIABLE =
  "Algunas unidades cuentan además con horno eléctrico, anafe, tostadora, cafetera, exprimidor o balcón con vista al atardecer.";

// No están incluidos: siempre con consulta previa
export const OPCIONALES = [
  { id: "desayuno", nombre: "Desayuno completo", texto: "A pedido: facturas, pan, bizcochitos, fiambre, queso, mermeladas e infusiones." },
  { id: "jacuzzi", nombre: "Jacuzzi climatizado", texto: "Independiente de la piscina. Se habilita con reserva previa: no queda encendido todo el día." },
  { id: "batas", nombre: "Batas y reposeras", texto: "En el jardín hay reposeras. Si querés las tuyas para la estadía, también se alquilan, igual que las batas." },
  { id: "mascota", nombre: "Viajar con mascota", texto: "Con aviso y confirmación previa." },
];

// Meses (1 a 12) con la piscina climatizada
export const MESES_CLIMATIZADA = [5, 6, 7, 8, 9];

export const ESPACIOS = [
  { video: "piscina-sol", texto: "Reposeras al sol, entre palmeras", alt: "Piscina con reposeras, sombrilla y palmeras" },
  { foto: "jacuzzi", texto: "Jacuzzi climatizado, con reserva previa", alt: "Jacuzzi al aire libre frente al jardín, con un plato de frutas en el borde" },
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

// Condiciones: se muestran antes de señar
export const RESERVAS = [
  {
    id: "pago",
    icono: "estrella",
    nombre: "Reserva y pago",
    grupos: [
      { puntos: ["Estadía mínima: 2 noches.", "Con el 50 % de seña queda congelada tu fecha."] },
      {
        titulo: "Medios de pago",
        puntos: ["Precio especial en efectivo o por transferencia bancaria.", "Hasta 3 cuotas sin interés con tarjeta de crédito."],
      },
    ],
  },
  {
    id: "cancelacion",
    icono: "info",
    nombre: "Cancelación y cambios de fecha",
    grupos: [
      {
        titulo: "Si avisás a tiempo",
        puntos: [
          "Temporada alta (verano y feriados largos): con 15 días o más.",
          "Temporada baja: con 7 días o más.",
          "La seña no se devuelve en dinero: queda como saldo a favor para reprogramar, según disponibilidad. La validez te la confirmamos al reservar.",
        ],
      },
      {
        titulo: "Fuera de ese plazo",
        puntos: ["Si cancelás más tarde o no te presentás, se pierde la seña del 50 %.", "Si te vas antes de lo previsto, se abona el total reservado."],
      },
    ],
  },
  {
    id: "mascotas",
    icono: "palmera",
    nombre: "Mascotas",
    grupos: [
      {
        puntos: [
          "Aceptamos mascotas con aviso y confirmación previa al reservar.",
          "Perros pequeños o medianos: como referencia, hasta 10–13 kg. Máximo una mascota por unidad.",
        ],
      },
      {
        titulo: "Condiciones",
        puntos: [
          "Vacunas y desparasitación al día.",
          "Con correa en los espacios comunes, y sin entrar a la piscina ni al jacuzzi.",
          "Sin subir a camas ni sillones. Traé sus platos y su manta.",
          "Tiene un adicional único por limpieza especial y un depósito en garantía, que se devuelve íntegro a la salida si la unidad queda en condiciones. Consultá los valores al reservar.",
        ],
      },
    ],
  },
];

export const INFO = [
  ["¿Cuáles son los horarios?", "Ingreso (check-in) desde las 12:00. Salida (check-out) hasta las 9:30."],
  [
    "¿Tienen estacionamiento?",
    "El complejo no cuenta con cochera propia ni estacionamiento interno. Estamos en una zona residencial tranquila a media cuadra de las Termas; quienes llegan en auto pueden consultarnos al reservar por opciones para estacionar en la zona.",
  ],
  ["¿Puedo cocinar en la unidad?", "Todas tienen heladera, microondas, pava eléctrica, vajilla y utensilios. Algunas suman horno eléctrico o anafe: si lo necesitás, avisanos al consultar."],
  ["¿El desayuno y el jacuzzi están incluidos?", "No, son adicionales opcionales. Pedilos al consultar y te contamos cómo se reservan."],
  ["¿La piscina se usa en invierno?", "Sí, está abierta todo el año. De mayo a septiembre está climatizada, a unos 40 °C."],
];
