// Modo claro u oscuro. Al abrir lo pone el script de index.html, para que no parpadee; acá se cambia y se recuerda.
const COLOR_BARRA = { claro: "#ebe2d2", oscuro: "#223941" }; // --fondo-alt de cada modo, en estilos/tema.css

export const temaActual = () => document.documentElement.dataset.tema;

export function aplicarTema(modo) {
  document.documentElement.dataset.tema = modo;
  document.querySelector('meta[name="theme-color"]').content = COLOR_BARRA[modo];
}

// Con el almacenamiento bloqueado (navegación privada) el modo cambia igual, pero no se recuerda
export function recordarTema(modo) {
  try {
    localStorage.setItem("tema", modo);
  } catch {
    /* no se puede guardar */
  }
}

export function temaElegido() {
  try {
    return localStorage.getItem("tema");
  } catch {
    return null;
  }
}
