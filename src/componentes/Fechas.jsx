import { NOCHES_MINIMAS, PERSONAS_MAXIMAS } from "../datos/apart";
import { hoyISO, noches, sumarDias } from "../datos/consulta";

// Llegada, salida y personas. Se usa en la portada y en el formulario, con los mismos datos.
export default function Fechas({ id, consulta, cambiar }) {
  const { llegada, salida, personas } = consulta;
  const hoy = hoyISO();

  // Si la salida quedó antes de la estadía mínima, se corre sola
  const cambiarLlegada = (valor) =>
    cambiar({ llegada: valor, ...(valor && salida && noches(valor, salida) < NOCHES_MINIMAS && { salida: sumarDias(valor, NOCHES_MINIMAS) }) });

  return (
    <>
      <label className="campo" htmlFor={`${id}-llegada`}>
        <span>Llegada</span>
        <input id={`${id}-llegada`} type="date" min={hoy} value={llegada} onChange={(e) => cambiarLlegada(e.target.value)} />
      </label>
      <label className="campo" htmlFor={`${id}-salida`}>
        <span>Salida</span>
        <input id={`${id}-salida`} type="date" min={sumarDias(llegada || hoy, NOCHES_MINIMAS)} value={salida} onChange={(e) => cambiar({ salida: e.target.value })} />
      </label>
      <label className="campo" htmlFor={`${id}-personas`}>
        <span>Personas</span>
        <select id={`${id}-personas`} value={personas} onChange={(e) => cambiar({ personas: +e.target.value, unidad: "" })}>
          {Array.from({ length: PERSONAS_MAXIMAS }, (_, i) => (
            <option key={i} value={i + 1}>
              {i + 1} {i ? "personas" : "persona"}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
