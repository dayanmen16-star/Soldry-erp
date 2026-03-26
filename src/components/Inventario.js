import React, { useState, useEffect } from "react";
import { guardarDatos, obtenerDatos } from "../services/db";

function Inventario() {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    setProductos(obtenerDatos("productos"));
  }, []);

  useEffect(() => {
    guardarDatos("productos", productos);
  }, [productos]);

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setTimeout(() => setMensaje(""), 2000);
  };

  const agregarProducto = () => {
    if (nombre.trim() === "") return;
    setProductos([...productos, nombre]);
    setNombre("");
    mostrarMensaje("Producto guardado correctamente ✅");
  };

  const eliminarProducto = (index) => {
    const confirmar = window.confirm("¿Eliminar este producto?");

    if (confirmar) {
      const nuevaLista = productos.filter((_, i) => i !== index);
      setProductos(nuevaLista);
      mostrarMensaje("Producto eliminado correctamente ❌");
    }
  };

  return (
    <div className="card">
      <h2>Inventario</h2>

      {mensaje && <p className="mensaje">{mensaje}</p>}

      <input
        type="text"
        placeholder="Nombre del producto"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <button onClick={agregarProducto}>Agregar</button>

      <ul>
        {productos.map((prod, index) => (
          <li key={index}>
            {prod}
            <button onClick={() => eliminarProducto(index)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Inventario;