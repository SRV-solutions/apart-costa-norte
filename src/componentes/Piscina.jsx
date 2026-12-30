import { climatizada } from "../datos/consulta";
import Foto from "./Foto";

const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

export default function Piscina() {
  const actual = new Date().getMonth();

  return (
    <section id="piscina" className="seccion piscina">
      <div className="ancho">
        <div className="titulo">
          <h2>Piscina todo el año</h2>
          <p>Fresca cuando hace calor y climatizada de mayo a septiembre.</p>
        </div>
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
        <div className="piscina-fotos">
          <figure>
            <Foto nombre="reposeras" alto={1080} alt="Reposeras al borde de la piscina" sizes="(min-width: 760px) 40vw, 100vw" />
            <figcaption>Reposeras al borde del agua</figcaption>
          </figure>
          <figure>
            <Foto nombre="jacuzzi" alt="Jacuzzi al aire libre frente a las unidades" sizes="(min-width: 760px) 27vw, 50vw" />
            <figcaption>Jacuzzi climatizado, por turnos</figcaption>
          </figure>
          <figure>
            <Foto nombre="jardin" alto={907} alt="Mesa y sillas blancas en el jardín" sizes="(min-width: 760px) 33vw, 50vw" />
            <figcaption>Mesas en el jardín</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
