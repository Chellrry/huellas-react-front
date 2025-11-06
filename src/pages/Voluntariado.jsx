import React from "react";
import "../assets/style.css";

export default function Voluntariado() {
  return (
    <main className="voluntariado-page">
      <section className="hero-franja">
        <h1>Voluntariado</h1>
      </section>

      <section className="intro-vol">
        <p>Haz parte de esta hermosa comunidad.</p>
      </section>

      <section className="vol-imagen" id="vol-imagen">
         <div className="content">
          <img src="/imgs-rsc/volanimal2.jpg" alt="Animales" />
          </div>
          </section>


      <section className="vol-texto">
        <p>
          ¿Te gustaría colaborar con nosotros? Nos encantaría contar con voluntarios dispuestos a apoyar en diferentes áreas. 
          Puedes ayudarnos gestionando nuestras redes sociales, compartiendo nuestras publicaciones, buscando adoptantes 
          y aportando recursos que marcan la diferencia.
        </p>

        <p>
          Otra forma de colaborar es participando en las jornadas de adopción, cuidando, alimentando y promoviendo a los animales durante el evento. 
          Si amas a los animales y quieres formar parte del equipo de voluntarios de nuestra fundación, esta es tu oportunidad.
        </p>
      </section>

      <section className="vol-final">
        <p>Anímate y únete a nosotros.</p>
        <button className="btn-voluntariado">Solicitud voluntariado.</button>
      </section>
    </main>
  );
}
