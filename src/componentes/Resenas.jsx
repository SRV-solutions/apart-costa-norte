import { resenas } from "../datos/ejemplos";
import Ejemplo from "./Ejemplo";
import Titulo from "./Titulo";

export default function Resenas() {
  const lista = resenas();
  if (!lista.length) return null;

  return (
    <section id="resenas" className="seccion resenas">
      <div className="ancho">
        <Titulo icono="estrella" etiqueta="Reseñas">
          Lo que cuentan al volver
        </Titulo>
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
