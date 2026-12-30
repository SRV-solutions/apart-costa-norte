import { LuPlus } from "react-icons/lu";
import { INFO } from "../datos/apart";
import Titulo from "./Titulo";

export default function Info() {
  return (
    <section id="info" className="seccion info">
      <div className="ancho info-grilla">
        <Titulo icono="info" etiqueta="Info útil" texto="¿Te quedó otra duda? Escribinos y te contestamos nosotros, los dueños.">
          Lo que conviene saber antes de venir
        </Titulo>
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
