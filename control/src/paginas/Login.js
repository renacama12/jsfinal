import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function LoginPage() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Usuarios de prueba
    const credenciales = [
      { usuario: "admin", password: "admin123", rol: "administrador" },
      { usuario: "mesero", password: "1234", rol: "mesero" },
      { usuario: "cocinero", password: "1234", rol: "cocinero" },
    ];

    const user = credenciales.find(
      (u) => u.usuario === usuario && u.password === password
    );

    if (user) {
      // Guarda el rol y usuario en el localStorage
      localStorage.setItem("rol", user.rol);
      localStorage.setItem("usuario", user.usuario);

      // Redirige al dashboard
      navigate("/dashboard");
    } else {
      setError("Usuario o contraseña incorrectos.");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <form
        onSubmit={handleLogin}
        className="p-4 bg-white rounded shadow"
        style={{ width: "350px" }}
      >
        <h3 className="text-center mb-4">Inicio de Sesión</h3>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="mb-3">
          <label className="form-label">Usuario</label>
          <input
            type="text"
            className="form-control"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            placeholder="Ingrese su usuario"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingrese su contraseña"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Ingresar
        </button>
      </form>
    </div>
  );
}
