import { CONTACTO, DISTANCIAS, PASEOS } from "../datos/apart";
import Foto from "./Foto";
import IconoMarca from "./IconoMarca";
import Titulo from "./Titulo";
import Video from "./Video";

const TOTAL = DISTANCIAS.at(-1).metros;

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="seccion">
      <div className="ancho">
        <Titulo icono="lugar" etiqueta="Ubicación" texto="Las Termas, el lago y la terminal quedan a menos de cuatro cuadras.">
          Salís caminando a todo
        </Titulo>
        <ol className="distancias">
          {DISTANCIAS.map((d) => (
            <li key={d.nombre} style={{ "--lugar": d.metros / TOTAL }}>
              <strong>{d.nombre}</strong>
              <span>{d.texto}</span>
            </li>
          ))}
        </ol>
        <div className="paseos">
          {PASEOS.map((p) => (
            <article key={p.nombre}>
              {p.video ? (
                <Video nombre={p.video} alt={p.alt} ancho={960} alto={720} />
              ) : (
                <Foto nombre={p.foto} alt={p.alt} ancho={1080} alto={810} sizes="(min-width: 760px) 50vw, 100vw" />
              )}
              <h3>{p.nombre}</h3>
              <p>{p.texto}</p>
            </article>
          ))}
        </div>
        <a className="boton borde" href={CONTACTO.mapa} target="_blank" rel="noopener">
          <IconoMarca nombre="lugar" /> Cómo llegar
        </a>
      </div>
    </section>
  );
}
