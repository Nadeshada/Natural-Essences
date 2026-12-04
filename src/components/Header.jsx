function Header({ setPagina, setBusqueda, busqueda }) {
  function buscar(e) {
    e.preventDefault()
    setPagina('tienda')
  }

  return (
    <header className="header-principal">
      <div className="header-contenido">

        <a
          href="#inicio"
          className="marca-header"
          onClick={(e) => {
            e.preventDefault()
            setPagina('inicio')
          }}
        >
          <img
            src="/imagenes/NATURAL E LOGO.PNG.jpeg"
            alt="Natural Essence's"
          />
          <div className="marca-texto">
            <span className="marca-titulo">Natural Essence's</span>
            <span className="marca-subtitulo">
              Infusiones naturales
            </span>
          </div>
        </a>

        <nav className="navegacion-principal">
          {[
            ['Inicio', 'inicio'],
            ['Nosotros', 'nosotros'],
            ['Tienda', 'tienda'],
            ['Contacto', 'contacto']
          ].map(([nombre, pagina]) => (
            <button
              key={pagina}
              onClick={() => setPagina(pagina)}
            >
              {nombre}
            </button>
          ))}
        </nav>

        <div className="herramientas-header">
          <form className="busqueda-header" onSubmit={buscar}>
            <input
              type="text"
              placeholder="Buscar infusiones..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <button type="submit" aria-label="Buscar">⌕</button>
          </form>

          <button
            className="accion-header"
            onClick={() => setPagina('login')}
            title="Mi cuenta"
          >
            ♙
          </button>

          <button
            className="accion-header"
            onClick={() => setPagina('carrito')}
            title="Mi carrito"
          >
            🛒
          </button>

          <button
            className="accion-header"
            onClick={() => setPagina('favoritos')}
            title="Mis favoritos"
          >
            ♡
          </button>
        </div>

      </div>
    </header>
  )
}

export default Header
