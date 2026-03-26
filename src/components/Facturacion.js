import React, { useState } from "react";

function Facturacion() {
  const [producto, setProducto] = useState("");
  const [precio, setPrecio] = useState("");
  const [factura, setFactura] = useState([]);

  const agregarProducto = () => {
    if (producto === "" || precio === "") return;

    const nuevo = {
      producto,
      precio: parseFloat(precio)
    };

    setFactura([...factura, nuevo]);
    setProducto("");
    setPrecio("");
  };

  const total = factura.reduce((sum, item) => sum + item.precio, 0);

  return (
    <div className="card">
      <h2>Facturación</h2>

      <input
        type="text"
        placeholder="Producto"
        value={producto}
        onChange={(e) => setProducto(e.target.value)}
      />

      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
      />

      <button onClick={agregarProducto}>Agregar</button>

      <ul>
        {factura.map((item, index) => (
          <li key={index}>
            {item.producto} - ${item.precio}
          </li>
        ))}
      </ul>

      <h3>Total: ${total}</h3>
    </div>
  );
}

export default Facturacion;