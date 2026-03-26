import React, { useState, useEffect } from "react";
import { guardarDatos, obtenerDatos } from "../services/db";

function Proveedores() {
  const [proveedores, setProveedores] = useState([]);
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    setProveedores(obtenerDatos("proveedores"));
  }, []);

  useEffect(() => {
    guardarDatos("proveedores", proveedores);
  }, [proveedores]);

  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setTimeout(() => setMensaje(""), 2000);
  };

  const agregarProveedor = () => {
    if (nombre.trim() === "") return;
    setProveedores([...proveedores, nombre]);
    setNombre("");
    mostrarMensaje("Proveedor guardado correctamente ✅");
  };

  const eliminarProveedor = (index) => {
    const confirmar = window.confirm("¿Eliminar este proveedor?");

    if (confirmar) {
      const nuevaLista = proveedores.filter((_, i) => i !== index);
      setProveedores(nuevaLista);
      mostrarMensaje("Proveedor eliminado correctamente ❌");
    }
  };

  return (
    <div className="card">
      <h2>Proveedores</h2>

      {mensaje && <p className="mensaje">{mensaje}</p>}

      <input
        type="text"
        placeholder="Nombre del proveedor"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <button onClick={agregarProveedor}>Agregar</button>

      <ul>
        {proveedores.map((prov, index) => (
          <li key={index}>
            {prov}
            <button onClick={() => eliminarProveedor(index)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Proveedores;