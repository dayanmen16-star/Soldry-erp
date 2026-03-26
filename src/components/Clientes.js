import React, { useState, useEffect } from "react";
import { guardarDatos, obtenerDatos } from "../services/db";

function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [editando, setEditando] = useState(null);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    setClientes(obtenerDatos("clientes"));
  }, []);

  useEffect(() => {
    guardarDatos("clientes", clientes);
  }, [clientes]);

  // Mostrar mensaje temporal
  const mostrarMensaje = (texto) => {
    setMensaje(texto);
    setTimeout(() => {
      setMensaje("");
    }, 2000);
  };

  const agregarCliente = () => {
    if (nombre.trim() === "") return;

    if (editando !== null) {
      const nuevos = [...clientes];
      nuevos[editando] = nombre;
      setClientes(nuevos);
      setEditando(null);
      mostrarMensaje("Cliente actualizado correctamente ✅");
    } else {
      setClientes([...clientes, nombre]);
      mostrarMensaje("Cliente guardado correctamente ✅");
    }

    setNombre("");
  };

  const eliminarCliente = (index) => {
  const confirmar = window.confirm("¿Estás segura de eliminar este cliente?");

  if (confirmar) {
    const nuevaLista = clientes.filter((_, i) => i !== index);
    setClientes(nuevaLista);
    mostrarMensaje("Cliente eliminado correctamente ❌");
  }
};

  const editarCliente = (index) => {
    setNombre(clientes[index]);
    setEditando(index);
  };

  return (
    <div className="card">
      <h2>Clientes</h2>

      {mensaje && <p className="mensaje">{mensaje}</p>}

      <input
        type="text"
        placeholder="Nombre del cliente"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <button onClick={agregarCliente}>
        {editando !== null ? "Actualizar" : "Agregar"}
      </button>

      <ul>
        {clientes.map((cliente, index) => (
          <li key={index}>
            {cliente}
            <button onClick={() => editarCliente(index)}>Editar</button>
            <button onClick={() => eliminarCliente(index)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Clientes;