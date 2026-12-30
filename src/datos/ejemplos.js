// TODO lo que hay en este archivo es de EJEMPLO y en la web lleva la etiqueta «Ejemplo». Antes de publicar, los
// dueños tienen que dar el dato real: se reemplaza acá y se pone `ejemplo: false`. Lo que siga siendo de ejemplo se
// ve solo con `npm run dev`: en la web publicada no aparece. (En las pruebas import.meta.env no existe.)
export const MOSTRAR_EJEMPLOS = import.meta.env?.DEV ?? true;

// Precio por persona y por noche. Los de dos ambientes y dúplex son los que publicaron en Instagram el 28/12/2026
// para esa semana (no aclaran si son por noche); el del monoambiente está inventado.
const TARIFAS = {
  monoambiente: { precio: 32000, ejemplo: true },
  "dos-ambientes": { precio: 30000, ejemplo: true },
  duplex: { precio: 25000, ejemplo: true },
};

const ADICIONALES = {
  jacuzzi: { texto: "$15.000 por turno", ejemplo: true },
  mascota: { texto: "$8.000 por noche", ejemplo: true },
};

// Textos de muestra, sin nombres ni puntajes. Reemplazar por reseñas reales, con permiso de quien las escribió.
const RESENAS = [
  { texto: "Dejamos el bolso y a los cinco minutos ya estábamos en las Termas. A la vuelta, pileta y mate en el jardín.", quien: "Viaje en familia", ejemplo: true },
  { texto: "Un lugar tranquilo, con todo lo necesario para estar cómodos. Nos recibieron los dueños y nos recomendaron qué hacer.", quien: "Escapada en pareja", ejemplo: true },
  { texto: "Fuimos en invierno y la piscina climatizada fue lo mejor. El dúplex nos quedó justo para los seis.", quien: "Grupo de amigos", ejemplo: true },
];

const visible = (dato) => (dato && (MOSTRAR_EJEMPLOS || !dato.ejemplo) ? dato : null);
export const tarifaDe = (id) => visible(TARIFAS[id]);
export const adicionalDe = (id) => visible(ADICIONALES[id]);
export const resenas = () => RESENAS.filter(visible);
export const pesos = (n) => `$${n.toLocaleString("es-AR")}`;
