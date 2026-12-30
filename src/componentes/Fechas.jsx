import { LuCalendar, LuChevronDown } from "react-icons/lu";
import { NOCHES_MINIMAS, PERSONAS_MAXIMAS, UNIDADES } from "../datos/apart";
import { hoyISO, noches, sirve, sumarDias } from "../datos/consulta";

function Fecha({ id, nombre, valor, min, cambiar }) {
  return (
    <label className="campo" htmlFor={id}>
      <span className="campo-nombre">{nombre}</span>
      <span className="campo-caja">
        <input id={id} type="date" className={valor ? undefined : "vacio"} min={min} value={valor} onChange={(e) => cambiar(e.target.value)} />
        {!valor && (
          <span className="campo-ayuda" aria-hidden="true">
            Elegí el día
          </span>
        )}
        <LuCalendar aria-hidden="true" />
      </span>
    </label>
  );
}

// Llegada, salida y personas. Se usa en la portada y en el formulario, con los mismos datos.
export default function Fechas({ id, consulta, cambiar }) {
  const { llegada, salida, personas, unidad } = consulta;
  const hoy = hoyISO();

  // Si la salida quedó antes de la estadía mínima, se corre sola
  const cambiarLlegada = (valor) =>
    cambiar({ llegada: valor, ...(valor && salida && noches(valor, salida) < NOCHES_MINIMAS && { salida: sumarDias(valor, NOCHES_MINIMAS) }) });

  // Si ya no entran en la unidad elegida, vuelve a «La que me recomienden»
  const cambiarPersonas = (cantidad) => {
    const elegida = UNIDADES.find((u) => u.id === unidad);
    cambiar({ personas: cantidad, ...(elegida && !sirve(elegida, cantidad) && { unidad: "" }) });
  };

  return (
    <>
      <Fecha id={`${id}-llegada`} nombre="Llegada" valor={llegada} min={hoy} cambiar={cambiarLlegada} />
      <Fecha id={`${id}-salida`} nombre="Salida" valor={salida} min={sumarDias(llegada || hoy, NOCHES_MINIMAS)} cambiar={(valor) => cambiar({ salida: valor })} />
      <label className="campo campo-personas" htmlFor={`${id}-personas`}>
        <span className="campo-nombre">Personas</span>
        <span className="campo-caja">
          <select id={`${id}-personas`} value={personas} onChange={(e) => cambiarPersonas(+e.target.value)}>
            {Array.from({ length: PERSONAS_MAXIMAS }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1} {i ? "personas" : "persona"}
              </option>
            ))}
          </select>
          <LuChevronDown aria-hidden="true" />
        </span>
      </label>
    </>
  );
}
