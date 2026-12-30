import { useEffect, useState } from "react";
import { LuMapPin, LuMessageCircle, LuPhone } from "react-icons/lu";
import { CONTACTO } from "./datos/apart";
import Cabecera from "./componentes/Cabecera";
import Portada from "./componentes/Portada";
import Unidades from "./componentes/Unidades";
import Piscina from "./componentes/Piscina";
import Ubicacion from "./componentes/Ubicacion";
import Resenas from "./componentes/Resenas";
import Info from "./componentes/Info";
import Consulta from "./componentes/Consulta";
import Pie from "./componentes/Pie";

export default function App() {
  // La consulta se comparte: lo que se elige en la portada o en una unidad ya aparece cargado en el formulario
  const [consulta, setConsulta] = useState({ llegada: "", salida: "", personas: 2, unidad: "", extras: [] });
  const cambiar = (datos) => setConsulta((c) => ({ ...c, ...datos }));

  // En el celular, la barra fija se esconde mientras se ve alguno de los dos formularios
  const [formularioALaVista, setFormularioALaVista] = useState(false);
  useEffect(() => {
    const visibles = new Set();
    const ojo = new IntersectionObserver((cambios) => {
      for (const c of cambios) visibles[c.isIntersecting ? "add" : "delete"](c.target);
      setFormularioALaVista(visibles.size > 0);
    });
    document.querySelectorAll("form").forEach((f) => ojo.observe(f));
    return () => ojo.disconnect();
  }, []);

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
        <Resenas />
        <Info />
        <Consulta consulta={consulta} cambiar={cambiar} />
      </main>
      <Pie />
      <div className={`barra-movil${formularioALaVista ? " escondida" : ""}`}>
        <a className="boton borde" href={`tel:${CONTACTO.telefono}`} aria-label="Llamar">
          <LuPhone aria-hidden="true" />
        </a>
        <a className="boton borde" href={CONTACTO.mapa} target="_blank" rel="noopener" aria-label="Cómo llegar">
          <LuMapPin aria-hidden="true" />
        </a>
        <a className="boton" href="#consultar">
          <LuMessageCircle aria-hidden="true" /> Consultar fechas
        </a>
      </div>
    </>
  );
}
