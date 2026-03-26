import React, { useState } from "react";
import "./App.css";

import logo from "./assets/logo.png";

import Login from "./components/Login";
import Clientes from "./components/Clientes";
import Proveedores from "./components/Proveedores";
import Facturacion from "./components/Facturacion";
import Dashboard from "./components/Dashboard";
import Inventario from "./components/Inventario";

function App() {
  const [logueado, setLogueado] = useState(false);
  const [vista, setVista] = useState("dashboard");

  if (!logueado) {
    return <Login onLogin={setLogueado} />;
  }

  const renderVista = () => {
    switch (vista) {
      case "clientes":
        return <Clientes />;
      case "proveedores":
        return <Proveedores />;
      case "facturacion":
        return <Facturacion />;
      case "inventario":
        return <Inventario />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="container">
      <div className="sidebar">
        <img src={logo} alt="logo" className="logo" />

        <h2>Soldry ERP</h2>

        <button onClick={() => setVista("dashboard")}>Inicio</button>
        <button onClick={() => setVista("inventario")}>Inventario</button>
        <button onClick={() => setVista("clientes")}>Clientes</button>
        <button onClick={() => setVista("proveedores")}>Proveedores</button>
        <button onClick={() => setVista("facturacion")}>Facturación</button>

        <button onClick={() => setLogueado(false)}>Cerrar sesión</button>
      </div>

      <div className="content">{renderVista()}</div>
    </div>
  );
}

export default App;