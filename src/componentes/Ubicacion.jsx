import { CONTACTO, DISTANCIAS, MAPA, PASEOS, RESENAS } from "../datos/apart";
import Foto from "./Foto";
import IconoMarca from "./IconoMarca";
import Titulo from "./Titulo";
import Video from "./Video";

const TOTAL = DISTANCIAS.at(-1).metros;

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="seccion">
      <div className="ancho">
        <Titulo icono="lugar" etiqueta="Ubicación" texto="A media cuadra de las Termas y a una cuadra del lago. Hace más de 20 años que recibimos familias.">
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
        <div className="lugar">
          <iframe className="mapa" src={MAPA.incrustado} title={`Mapa: ${CONTACTO.direccion}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <div>
            <h3>Dónde estamos</h3>
            <p>{CONTACTO.direccion}</p>
            <a className="boton borde" href={MAPA.link} target="_blank" rel="noopener">
              <IconoMarca nombre="lugar" /> Cómo llegar
            </a>
            <h3>Lo que dicen los huéspedes</h3>
            <ul className="puntajes">
              {RESENAS.map((s) => (
                <li key={s.sitio}>
                  <a href={s.link} target="_blank" rel="noopener">
                    <strong>{s.puntaje}</strong>
                    <span>
                      de {s.sobre} en {s.sitio}, {s.cantidad}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
