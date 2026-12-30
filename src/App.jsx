import { useState } from "react";
import BotonWhatsapp from "./componentes/BotonWhatsapp";
import Cabecera from "./componentes/Cabecera";
import Portada from "./componentes/Portada";
import Unidades from "./componentes/Unidades";
import Piscina from "./componentes/Piscina";
import Ubicacion from "./componentes/Ubicacion";
import Reservas from "./componentes/Reservas";
import Info from "./componentes/Info";
import Consulta from "./componentes/Consulta";
import Pie from "./componentes/Pie";

export default function App() {
  // La consulta se comparte: lo que se elige en la portada o en una unidad ya aparece cargado en el formulario
  const [consulta, setConsulta] = useState({ llegada: "", salida: "", personas: 2, unidad: "", extras: [] });
  const cambiar = (datos) => setConsulta((c) => ({ ...c, ...datos }));

  return (
    <>
      <a className="saltar" href="#contenido">
        Ir al contenido
      </a>
      <Cabecera />
      <main id="contenido">
        <Portada consulta={consulta} cambiar={cambiar} />
        <Unidades personas={consulta.personas} cambiar={cambiar} />
        <Piscina />
        <Ubicacion />
        <Info />
        <Reservas />
        <Consulta consulta={consulta} cambiar={cambiar} />
      </main>
      <Pie />
      <BotonWhatsapp />
    </>
  );
}
