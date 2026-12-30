import { useEffect, useState } from "react";
import { LuMessageCircle, LuPhone } from "react-icons/lu";
import { CONTACTO } from "../datos/apart";
import IconoMarca from "./IconoMarca";

// Accesos fijos abajo, solo en el celular
export default function BarraMovil() {
  // Se esconde mientras se ve alguno de los dos formularios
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
    <div className={`barra-movil${formularioALaVista ? " escondida" : ""}`}>
      <a className="boton borde" href={`tel:${CONTACTO.telefono}`} aria-label="Llamar">
        <LuPhone aria-hidden="true" />
      </a>
      <a className="boton borde" href={CONTACTO.mapa} target="_blank" rel="noopener" aria-label="Cómo llegar">
        <IconoMarca nombre="lugar" />
      </a>
      <a className="boton" href="#consultar">
        <LuMessageCircle aria-hidden="true" /> Consultar fechas
      </a>
    </div>
  );
}
