function Favoritos({ favoritos, setPagina, setProductoSeleccionado }) {

  function verDetalle(producto) {
    setProductoSeleccionado(producto)
    setPagina('detalle')
  }

  return (
    <main className="pagina-favoritos">

      <section className="favoritos-encabezado">
        <span className="favoritos-decoracion" aria-hidden="true">♥</span>

        <h1>Mis productos favoritos</h1>

        <p>Los favoritos que elegiste para disfrutar de la naturaleza.</p>
      </section>

      {favoritos.length === 0 ? (
        <section className="favoritos-vacio">
          <span className="favoritos-corazon-vacio" aria-hidden="true">♡</span>
          <h2>Tu lista está esperando</h2>
          <p>Aún no tienes productos favoritos.</p>
          <p>Explora nuestras infusiones y guarda las que más te gusten.</p>
        </section>
      ) : (
        <section className="favoritos-listado">
          <div className="catalogo-productos">
            {favoritos.map(producto => (
              <article className="producto-tienda" key={producto.id}>
                <img src={producto.imagen} alt={producto.categoria} />

                <h3>{producto.categoria}</h3>
                <p>{producto.ingredientes}</p>
                <p>{producto.precio}</p>

                <button onClick={() => verDetalle(producto)}>
                  Ver detalle
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="favoritos-acciones">
        <button
          className="btn-volver-tienda"
          onClick={() => setPagina('tienda')}
        >
          <span aria-hidden="true">←</span>
          Volver a la tienda
        </button>
      </div>

    </main>
  )
}

export default Favoritos
