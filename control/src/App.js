import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Login from "./paginas/Login";
import Dashboard from "./paginas/Dashboard";
import GestionPedido from "./paginas/gestionpedido";
import Inventario from "./paginas/Inventario";
import ListaPedidos from "./paginas/ListaPedidos";
import Productos from "./paginas/Productos";
import Reportes from "./paginas/Reportes";
import "./App.css";

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
  <Route path="/" element={<Login />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/gestion" element={<GestionPedido />} />
  <Route path="/nuevo-pedido" element={<GestionPedido />} />
  <Route path="/lista-pedidos" element={<ListaPedidos />} />
  <Route path="/inventario" element={<Inventario />} />
  <Route path="/productos" element={<Productos />} />
  <Route path="/reportes" element={<Reportes />} />
</Routes>
      </div>
    </Router>
  );
}

export default App;