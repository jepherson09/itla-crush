import { useState } from "react";
import { supabase } from "../supabase";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: clave,
    });
    if (error) {
      setError("Correo o contraseña incorrectos");
    } else {
      navigate("/");
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "30px",
        background: "#fff0f5",
        borderRadius: "15px",
        boxShadow: "0 4px 15px rgba(255,107,157,0.3)",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#ff6b9d" }}>
        💕 Iniciar Sesión
      </h2>
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: "15px" }}>
          <label>Correo electrónico</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ff6b9d",
              marginTop: "5px",
            }}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Contraseña</label>
          <input
            type="password"
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ff6b9d",
              marginTop: "5px",
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#ff6b9d",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Entrar 💌
        </button>
      </form>
      <p style={{ textAlign: "center", marginTop: "15px" }}>
        ¿No tienes cuenta?{" "}
        <Link to="/registro" style={{ color: "#ff6b9d" }}>
          Regístrate aquí
        </Link>
      </p>
    </div>
  );
}
