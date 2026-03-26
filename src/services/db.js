// Guardar datos
export const guardarDatos = (clave, datos) => {
  localStorage.setItem(clave, JSON.stringify(datos));
};

// Obtener datos
export const obtenerDatos = (clave) => {
  const data = localStorage.getItem(clave);
  return data ? JSON.parse(data) : [];
};