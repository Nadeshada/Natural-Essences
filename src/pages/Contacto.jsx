function Contacto() {
  return (
    <main>

      {/* RUTA DE NAVEGACIÓN */}
      <section className="breadcrumb">
        <p>
          <a href="#inicio">Inicio</a> &gt; Contacto
        </p>
      </section>

      {/* INFORMACIÓN DE CONTACTO */}
      <section id="contacto">

        <h1>Contáctanos</h1>

        <div className="info-container">

          <div className="info-item">
            <i className="bi bi-telephone-fill"></i>
            <p>Llamadas</p>
            <p>01-7624265</p>
          </div>

          <div className="info-item">
            <i className="bi bi-whatsapp"></i>
            <p>WhatsApp</p>
            <p>969554691</p>
          </div>

          <div className="info-item">
            <i className="bi bi-envelope-at"></i>
            <p>Correo Electrónico</p>
            <p>naturalessence@gmail.com</p>
          </div>

          <div className="info-item">
            <i className="bi bi-geo-alt-fill"></i>
            <p>Dirección</p>
            <p>Jr. Tacna 936, Magdalena del Mar - Lima, Perú</p>
          </div>

        </div>

        {/* SUSCRIPCIÓN */}
        <section id="suscripcion">

          <h2>Suscríbete a nuestras ofertas</h2>

          <p>
            Regístrate para recibir promociones,
            descuentos y novedades.
          </p>

          <form>
            <input
              type="text"
              placeholder="Nombre"
              aria-label="Nombre"
            />

            <input
              type="email"
              placeholder="Correo electrónico"
              aria-label="Correo electrónico"
            />

            <button type="submit">
              Suscribirme
            </button>
          </form>

        </section>

      </section>

    </main>
  )
}

export default Contacto
