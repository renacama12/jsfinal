import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function LoginPage() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://localhost:3001/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Error al iniciar sesión");
        return;
      }

      // Guardamos el token y los datos del usuario
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", data.usuario);
      localStorage.setItem("rol", data.rol);

      // Redirige al dashboard
      navigate("/dashboard");
    } catch (error) {
      console.error("Error al conectar con el servidor:", error);
      setError("No se pudo conectar con el servidor. Verifica que esté activo.");
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        background: "linear-gradient(135deg, #c0bdf8ff, #3b82f6)",
      }}
    >
      <div
        className="card shadow-lg border-0"
        style={{
          width: "380px",
          borderRadius: "20px",
          backgroundColor: "white",
        }}
      >
        <div className="card-body p-4">
          <div className="text-center mb-3">
            <img
              src="/logo.png"
              alt="Logo"
              style={{ width: "170px", marginBottom: "10px" }}
            />
            <h4 className="fw-bold text-dark">Bienvenido</h4>
            <p className="text-muted mb-4">Inicia sesión para continuar</p>
          </div>

          {error && (
            <div className="alert alert-danger text-center py-2">{error}</div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Usuario</label>
              <input
                type="text"
                className="form-control form-control-lg"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Ingrese su usuario"
                required
                style={{ borderRadius: "10px" }}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Contraseña</label>
              <input
                type="password"
                className="form-control form-control-lg"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingrese su contraseña"
                required
                style={{ borderRadius: "10px" }}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 mt-2"
              style={{
                borderRadius: "10px",
                fontWeight: "600",
                background: "linear-gradient(135deg, #6366f1, #3b82f6)",
                border: "none",
              }}
            >
              Ingresar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

