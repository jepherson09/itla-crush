import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabase";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });
    supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
  }, []);

  const cerrarSesion = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <nav
      style={{
        background: "#ff6b9d",
        padding: "10px 20px",
        display: "flex",
        gap: "15px",
        alignItems: "center",
      }}
    >
      <span style={{ color: "white", fontWeight: "bold", fontSize: "20px" }}>
        💕 ITLA Crush
      </span>
      <Link to="/" style={{ color: "white" }}>
        Inicio
      </Link>
      {!user ? (
        <>
          <Link to="/login" style={{ color: "white" }}>
            Iniciar Sesión
          </Link>
          <Link to="/registro" style={{ color: "white" }}>
            Registrarse
          </Link>
        </>
      ) : (
        <>
          <Link to="/nueva" style={{ color: "white" }}>
            💌 Nueva Confesión
          </Link>
          <button
            onClick={cerrarSesion}
            style={{
              background: "white",
              color: "#ff6b9d",
              border: "none",
              padding: "5px 10px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Cerrar Sesión
          </button>
        </>
      )}
    </nav>
  );
}
