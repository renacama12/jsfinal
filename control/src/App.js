import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/navbar";
import Login from "./paginas/Login";
import Dashboard from "./paginas/Dashboard";
import GestionPedido from "./paginas/gestionpedido";
import Inventario from "./paginas/Inventario";
import ListaPedidos from "./paginas/ListaPedidos";
import Productos from "./paginas/Productos";
import Reportes from "./paginas/Reportes";
import Usuarios from "./paginas/Usuario";
import "./App.css";

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

// Componente que decide si mostrar el navbar
function AppContent() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/";

  return (
    <>
      {!hideNavbar && <Navbar />} {}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/gestion" element={<GestionPedido />} />
        <Route path="/nuevo-pedido" element={<GestionPedido />} />
        <Route path="/lista-pedidos" element={<ListaPedidos />} />
        <Route path="/inventario" element={<Inventario />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/reportes" element={<Reportes />} />
        <Route path="/usuario" element={<Usuarios />} />
      </Routes>
    </>
  );
}

export default App;