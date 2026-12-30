import Fechas from "./Fechas";
import Foto from "./Foto";

export default function Portada({ consulta, cambiar }) {
  const seguir = (e) => {
    e.preventDefault();
    document.querySelector("#consultar form").scrollIntoView();
  };

  return (
    <section className="portada">
      <div className="ancho portada-grilla">
        <div className="portada-texto">
          <p className="etiqueta">Federación · Entre Ríos</p>
          <h1>Tu pausa, a&nbsp;50&nbsp;metros de las Termas</h1>
          <p className="bajada">
            Unidades equipadas para 2 a 6 personas, con piscina y jardín, en una zona tranquila. Hace más de 20 años que recibimos familias.
          </p>
        </div>
        <Foto
          className="portada-foto"
          nombre="portada"
          alt="Piscina de Apart Costa Norte con reposeras, palmeras y las unidades detrás"
          sizes="(min-width: 960px) 44vw, 100vw"
          prioridad
        />
        <form className="reserva" onSubmit={seguir} aria-label="Consultar fechas">
          <Fechas id="portada" consulta={consulta} cambiar={cambiar} />
          <button className="boton" type="submit">
            Consultar
          </button>
        </form>
      </div>
    </section>
  );
}
