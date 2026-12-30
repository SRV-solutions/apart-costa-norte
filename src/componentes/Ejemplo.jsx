// Etiqueta para lo que todavía no es un dato real (src/datos/ejemplos.js)
export default function Ejemplo({ dato }) {
  return dato.ejemplo ? <span className="ejemplo">Ejemplo</span> : null;
}
