function Footer() {
  return (
    <footer className="footer-principal">
      <div className="footer-contenido">

        <div className="footer-marca">
          <img
            src="/imagenes/NATURAL E LOGO.PNG.jpeg"
            alt="Natural Essence's"
          />
          <h3>Natural Essence's</h3>
          <p>
            Conectamos la naturaleza contigo a través
            de cada infusión.
          </p>
        </div>

        <div className="footer-columna">
          <h3>Explora</h3>
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#tienda">Tienda</a>
          <a href="#contacto">Contacto</a>
        </div>

        <div className="footer-columna">
          <h3>Información</h3>
          <p>Vida y Bienestar Company E.I.R.L.</p>
          <p>RUC: 20615478821</p>
          <p>Jr. Tacna 936, Magdalena del Mar, Lima, Perú</p>
        </div>

        <div className="footer-columna footer-redes">
          <h3>Síguenos</h3>
          <a href="#">
            <img src="/imagenes/WhatsApp img.jpeg" alt="" />
            WhatsApp
          </a>
          <a href="#">
            <img src="/imagenes/instagran img.jpg" alt="" />
            Instagram
          </a>
          <a href="#">
            <img src="/imagenes/facebook img.jpg" alt="" />
            Facebook
          </a>
        </div>

      </div>

      <div className="footer-final">
        <p>© 2026 Natural Essence's. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
