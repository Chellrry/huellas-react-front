import React, { useEffect, useState } from "react";
import "../assets/style.css";

function Eventos() {
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8086/api/eventos")
      .then((response) => response.json())
      .then((data) => setEventos(data))
      .catch((error) => console.error("Error al cargar eventos:", error));
  }, []);

  return (
    <main className="eventos-page">
      {/* Encabezado */}
      <section className="hero-franja">
        <h1>Calendario de eventos</h1>
      </section>

      {/* Descripción corta */}
      <section className="intro-eventos">
        <p>No faltes a nuestros eventos!!!</p>
      </section>

      {/* Lista de eventos */}
      <section className="lista-eventos">
        {eventos.map((evento) => (
          <article key={evento.id} className="evento-card">
            <div className="evento-fecha">
              <p className="mes">{new Date(evento.fecha).toLocaleString("es-ES", { month: "long", year: "numeric" }).toUpperCase()}</p>
              <h2>{new Date(evento.fecha).getDate()}</h2>
              <p className="dia">{evento.dia_semana}</p>
            </div>

            <div className="evento-info">
              <h3 className="titulo">{evento.titulo}</h3>
              <p className="ubicacion"><strong>{evento.ubicacion}</strong></p>
              <p className="descripcion">{evento.descripcion}</p>
              {evento.hora_inicio && (
                <p className="horario">
                  {evento.hora_inicio} - {evento.hora_fin}
                </p>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Eventos;
