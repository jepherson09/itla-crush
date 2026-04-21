import { useEffect, useState } from "react";
import { supabase } from "../supabase";

export default function Home() {
  const [confesiones, setConfesiones] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
      const { data: conf } = await supabase
        .from("confesiones")
        .select("*")
        .order("created_at", { ascending: false });
      setConfesiones(conf || []);
    };
    init();
  }, []);

  const vis = user ? confesiones : confesiones.filter((c) => c.es_publica);

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Declaraciones de Amor</h1>
      {!user && <p>Inicia sesion para ver todas</p>}
      {vis.length === 0 && <p>No hay confesiones aun.</p>}
      {vis.map((c) => (
        <div
          key={c.id}
          style={{
            background: "#fff0f5",
            border: "1px solid #ff6b9d",
            borderRadius: "10px",
            padding: "15px",
            marginBottom: "15px",
          }}
        >
          <p>{c.cuerpo}</p>
          <p>
            Para: <strong>{c.destinatario}</strong>
          </p>
          <p>De: {c.es_anonima ? "Anonimo" : c.autor_usuario}</p>
        </div>
      ))}
    </div>
  );
}
