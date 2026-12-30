import { LuPlus } from "react-icons/lu";
import { INFO } from "../datos/apart";

export default function Info() {
  return (
    <section id="info" className="seccion info">
      <div className="ancho info-grilla">
        <div className="titulo">
          <h2>Lo que conviene saber antes de venir</h2>
          <p>¿Te quedó otra duda? Escribinos y te contestamos nosotros, los dueños.</p>
        </div>
        <div>
          {INFO.map(([pregunta, respuesta], i) => (
            <details key={pregunta} open={i === 0}>
              <summary>
                {pregunta} <LuPlus aria-hidden="true" />
              </summary>
              <p>{respuesta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
