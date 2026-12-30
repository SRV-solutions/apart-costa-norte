import Fechas from "./Fechas";
import Foto from "./Foto";

export default function Portada({ consulta, cambiar }) {
  const seguir = (e) => {
    e.preventDefault();
    document.getElementById("consultar").scrollIntoView();
  };

  return (
    <section className="portada">
      <div className="ancho portada-grilla">
        <div className="portada-texto">
          <h1>Tu pausa, a&nbsp;50&nbsp;metros de las Termas</h1>
          <p className="bajada">
            Unidades equipadas para 2 a 6 personas, con piscina y jardín, en una zona tranquila de Federación, Entre Ríos. Hace más de 20
            años que recibimos familias.
          </p>
        </div>
        <Foto
          className="portada-foto"
          nombre="piscina-palmeras"
          alt="Piscina de Apart Costa Norte rodeada de palmeras, reposeras y la galería de las unidades"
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
