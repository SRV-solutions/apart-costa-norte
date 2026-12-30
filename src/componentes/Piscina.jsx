import { climatizada } from "../datos/consulta";
import Foto from "./Foto";

const MESES = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

const FOTOS = [
  ["piscina", "Piscina con escalones", "Piscina con escalones, rodeada de palmeras"],
  ["jacuzzi", "Jacuzzi climatizado, por turnos", "Jacuzzi al aire libre frente al jardín, con un plato de frutas en el borde"],
  ["jardin", "Jardín con mesas y sombra", "Jardín con pasto, plantas grandes, mesa y banco"],
  ["borde", "Reposeras al borde del agua", "Plato de frutas al borde de la piscina, con reposeras detrás"],
];

export default function Piscina() {
  const actual = new Date().getMonth();

  return (
    <section id="piscina" className="seccion bloque">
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
        <ul className="deslizable espacios" aria-label="Fotos de los espacios comunes">
          {FOTOS.map(([foto, texto, alt]) => (
            <li key={foto}>
              <Foto nombre={foto} alt={alt} sizes="(min-width: 960px) 23vw, 72vw" />
              <p>{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
