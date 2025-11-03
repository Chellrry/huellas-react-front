import React, { useState, useEffect } from "react";

export default function Conocenos() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/personal")
      .then(res => res.json())
      .then(data => {
        setTeam(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error cargando personal:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Cargando personal...</p>;

  return (
    <main>
      <section className="hero-franja">
        <h1>Nuestro personal</h1>
      </section>

      <section className="intro text-center">
        <p>Personas que hacen posible esta comunidad.</p>
      </section>

      <section className="team-grid">
        {team.map(p => (
          <article key={p.id} className="team-card">
            <div className="avatar-wrap">
              <img src={p.foto} alt={p.nombre} className="avatar" />
            </div>
            <h3 className="team-name">{p.nombre}</h3>
            <p className="team-role">{p.cargo}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
