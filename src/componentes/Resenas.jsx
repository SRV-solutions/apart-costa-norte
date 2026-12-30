import { resenas } from "../datos/ejemplos";
import Ejemplo from "./Ejemplo";

export default function Resenas() {
  const lista = resenas();
  if (!lista.length) return null;

  return (
    <section id="resenas" className="seccion resenas">
      <div className="ancho">
        <div className="titulo">
          <h2>Lo que cuentan al volver</h2>
        </div>
        <div className="resenas-grilla">
          {lista.map((r) => (
            <figure key={r.texto}>
              <blockquote>{r.texto}</blockquote>
              <figcaption>
                {r.quien} <Ejemplo dato={r} />
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
