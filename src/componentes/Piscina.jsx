import { ESPACIOS } from "../datos/apart";
import { climatizada } from "../datos/consulta";
import Foto from "./Foto";
import Titulo from "./Titulo";
import Video from "./Video";

const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];


export default function Piscina() {
  const actual = new Date().getMonth();

  return (
    <section id="piscina" className="seccion bloque">
      <div className="ancho">
        <Titulo icono="agua" etiqueta="Agua y jardín" texto="Abierta los doce meses: agua fresca en verano y climatizada, a unos 40 °C, de mayo a septiembre.">
          Piscina todo el año
        </Titulo>
        <ol className="meses" aria-label="Cómo está la piscina en cada mes">
          {MESES.map((mes, i) => (
            <li key={mes} className={`${climatizada(i + 1) ? "tibia" : "fresca"}${i === actual ? " actual" : ""}`}>
              <span aria-hidden="true">{mes.slice(0, 3)}</span>
              <span className="oculto">
                {mes}: {climatizada(i + 1) ? "climatizada" : "fresca"}
                {i === actual && " (este mes)"}
              </span>
            </li>
          ))}
        </ol>
        <p className="referencias">
          <span className="fresca">Fresca</span>
          <span className="tibia">Climatizada</span>
          <span className="ahora">Ahora: {climatizada(actual + 1) ? "climatizada" : "fresca"}</span>
        </p>
        <ul className="deslizable espacios" aria-label="Espacios comunes">
          {ESPACIOS.map(({ foto, video, texto, alt }) => (
            <li key={texto}>
              {video ? <Video nombre={video} alt={alt} /> : <Foto nombre={foto} alt={alt} sizes="(min-width: 960px) 23vw, 72vw" />}
              <p>{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
