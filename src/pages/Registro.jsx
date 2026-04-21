import { useState } from "react";
import { supabase } from "../supabase";
import { useNavigate, Link } from "react-router-dom";

export default function Registro() {
  const [form, setForm] = useState({
    email: "",
    clave: "",
    usuario: "",
    nombre: "",
    apellido: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegistro = async (e) => {
    e.preventDefault();
    setError("");

    const { data, error: authError } = await supabase.auth.signUp({
      email: form.email,
      password: form.clave,
    });

    if (authError) {
      setError(authError.message);
      return;
    }

    const { error: profileError } = await supabase.from("profiles").insert({
      id: data.user.id,
      usuario: form.usuario,
      nombre: form.nombre,
      apellido: form.apellido,
    });

    if (profileError) {
      setError("Error al guardar el perfil: " + profileError.message);
      return;
    }

    navigate("/");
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
      <h2 style={{ textAlign: "center", color: "#ff6b9d" }}>💕 Crear Cuenta</h2>
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      <form onSubmit={handleRegistro}>
        {[
          { label: "Nombre", name: "nombre", type: "text" },
          { label: "Apellido", name: "apellido", type: "text" },
          { label: "Usuario", name: "usuario", type: "text" },
          { label: "Correo electrónico", name: "email", type: "email" },
          { label: "Contraseña", name: "clave", type: "password" },
        ].map((field) => (
          <div key={field.name} style={{ marginBottom: "15px" }}>
            <label>{field.label}</label>
            <input
              type={field.type}
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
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
        ))}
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
          Registrarse 💌
        </button>
      </form>
      <p style={{ textAlign: "center", marginTop: "15px" }}>
        ¿Ya tienes cuenta?{" "}
        <Link to="/login" style={{ color: "#ff6b9d" }}>
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}
