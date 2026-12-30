import IconoMarca from "./IconoMarca";

// Encabezado de sección como en las placas del apart: ícono, etiqueta en mayúsculas y título
export default function Titulo({ icono, etiqueta, children, texto }) {
  return (
    <div className="titulo">
      <p className="etiqueta">
        <span className="etiqueta-icono">
          <IconoMarca nombre={icono} />
        </span>
        {etiqueta}
      </p>
      <h2>{children}</h2>
      {texto && <p className="bajada">{texto}</p>}
    </div>
  );
}
