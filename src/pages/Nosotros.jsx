function Nosotros() {
  return (
    <main>

      {/* VIDEO PRINCIPAL */}
      <section className="video">
        <video autoPlay muted loop playsInline>
          <source src="/video/BANER VIDEO.mp4" type="video/mp4" />
        </video>

        <div className="texto">
          <h1>Donde nace la esencia</h1>
        </div>
      </section>

      {/* NUESTRA HISTORIA */}
      <section>
        <div className="contenedor-historia">
          <img src="/imagenes/NOSOTROS1.jpeg" alt="Nuestra historia" />

          <div className="contenido-texto">
            <h2>Nuestra historia</h2>
            <p>
              Vivimos en un mundo que nunca se apaga, donde el ruido exterior
              nos hace olvidar el ritmo natural de nuestro propio cuerpo.
              Así nació Natural essence's. Buscando un respiro del estrés
              diario, decidimos regresar a lo básico: la tierra. Recordamos
              que, durante miles de años, la humanidad encontró respuestas
              en las hojas, las flores y las raíces. Empezamos a mezclar
              ingredientes puros en la cocina, buscando no solo un gran
              sabor, sino un beneficio real para el cuerpo y la mente.
            </p>
          </div>
        </div>
      </section>

      {/* MISIÓN Y VISIÓN */}
      <section>
        <div className="contenedor-info">
          <img src="/imagenes/NOSOTROS2.jpeg" alt="Misión y Visión" />

          <div className="contenido-texto">
            <h2>Misión</h2>
            <p>
              Ofrecer a nuestros clientes infusiones naturales elaboradas
              con hierbas, flores y frutas cuidadosamente seleccionadas.
            </p>

            <h2>Visión</h2>
            <p>
              Ser una marca reconocida por inspirar a un estilo de vida
              mas natural y consciente.
            </p>
          </div>
        </div>
      </section>

    </main>
  )
}

export default Nosotros
