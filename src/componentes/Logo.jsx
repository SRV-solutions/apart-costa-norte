// El logo de Instagram, redibujado en vectores: tres hilos de vapor sobre el horizonte
const VAPOR = "M67 47C57 61 58 71 65 81C71 90 71 99 67 109C78 98 78 86 70 75C63 65 63 57 67 47Z";

export default function Logo({ className = "" }) {
  return (
    <svg className={`logo ${className}`} viewBox="12 38 140 74" aria-hidden="true">
      <path className="logo-horizonte" d="M5 85Q80 63 155 85Q80 71 5 85Z" />
      <path className="logo-vapor" d={VAPOR} />
      <path className="logo-vapor" d={VAPOR} transform="translate(14 -6)" />
      <path className="logo-vapor" d={VAPOR} transform="translate(28 1)" />
    </svg>
  );
}
