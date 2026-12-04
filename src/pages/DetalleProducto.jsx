import { useState } from 'react'

function DetalleProducto({
  producto,
  carrito,
  setCarrito,
  favoritos,
  setFavoritos
}) {
  const [cantidad, setCantidad] = useState(1)
  const [mensaje, setMensaje] = useState('')

    if (!producto) {
    return <p>No se ha seleccionado ningún producto.</p>
  }
  function disminuirCantidad() {
    if (cantidad > 1) {
      setCantidad(cantidad - 1)
    }
  }

  
  function agregarAlCarrito() {
    const productoExistente = carrito.find(
      item => item.id === producto.id
    )

    if (productoExistente) {
      setCarrito(carrito.map(item =>
        item.id === producto.id
          ? { ...item, cantidad: item.cantidad + cantidad }
          : item
      ))
    } else {
      setCarrito([
        ...carrito,
        { ...producto, cantidad: cantidad }
      ])
    }

    setMensaje('¡Producto agregado al carrito correctamente!')
  }

  function agregarAFavoritos() {
    const existe = favoritos.some(
      item => item.id === producto.id
    )

    if (!existe) {
      setFavoritos([...favoritos, producto])
    }

    setMensaje(
      existe
        ? 'Este producto ya está en favoritos.'
        : '¡Producto agregado a favoritos!'
    )
  }

  function aumentarCantidad() {
    setCantidad(cantidad + 1)
  }

  return (
    <main>

      {/* RUTA DE NAVEGACIÓN */}
      <section className="breadcrumb">
        <a href="#inicio">Inicio</a>
        {' > '}
        <a href="#tienda">Tienda</a>
        {' > Calma'}
      </section>

      {/* DETALLE DEL PRODUCTO */}
      <section className="detalle-producto">

        <div className="imagen-producto">
          <img src={producto.imagen} alt={`Infusión ${producto.categoria}`} />
          <button className="btn-zoom">🔍</button>
        </div>

        <div className="informacion-producto">

          <h1>{producto.categoria}</h1>
<p>{producto.ingredientes}</p>
<p>{producto.precio}</p>

          <p>
  Infusión elaborada con {producto.ingredientes}.
  Propiedad: {producto.beneficio}.
</p>

          <h2>Propiedades</h2>
<p>{producto.beneficio}</p>

         {producto.id === 1 && (
  <>
    <h2>Presentación</h2>
    <p>200g</p>
  </>
)}

          <div className="Cantidad">
            <label htmlFor="cantidad">Cantidad</label>

            <button type="button" onClick={disminuirCantidad}>
              -
            </button>

            <input
              type="number"
              id="cantidad"
              value={cantidad}
              min="1"
              onChange={(e) => {
                setCantidad(Math.max(1, Number(e.target.value) || 1))
              }}
            />

            <button type="button" onClick={aumentarCantidad}>
              +
            </button>
          </div>

          <div className="acciones">
  <button onClick={agregarAlCarrito}>
    Agregar al carrito
  </button>

  <button onClick={agregarAFavoritos}>
  Agregar a favoritos 💚
</button>
</div>
{mensaje && (
  <p className="mensaje-carrito">{mensaje}</p>
)}

        </div>
      </section>

      {/* INFORMACIÓN ADICIONAL */}
      <section className="informacion-extra">

  {producto.id === 1 ? (
    <>
      <article>
        <h2>Descripción</h2>
        <p>
          Relaja cuerpo y mente.
          Ayuda a reducir la ansiedad y el estrés diario.
        </p>
      </article>

      <article>
        <h2>Beneficios</h2>
        <p>
          Reduce el estrés y la ansiedad leve.
          Promueve la relajación mental y física.
          Mejora la calidad del sueño.
          Ayuda a calmar el sistema nervioso.
          Puede aliviar molestias digestivas relacionadas al estrés.
          Favorece el bienestar general.
        </p>
      </article>

      <article>
        <h2>Modo de uso</h2>
        <p>
          Calentar el agua hasta punto de ebullición.
          Apagar el fuego.
          Agregar las hierbas o mezcla de infusión.
          Tapar y dejar reposar de 5 a 10 minutos.
          Servir y consumir.
        </p>
      </article>

      <article>
        <h2>Información</h2>
        <p>100% Natural sin colorantes ni saborizantes artificiales.</p>
      </article>
    </>
  ) : (
    <article>
      <h2>Información adicional</h2>
      <p>
        Ingredientes: {producto.ingredientes}.
      </p>
      <p>
        Propiedad: {producto.beneficio}.
      </p>
      <p>La descripción detallada de esta mezcla está pendiente de completar.</p>
    </article>
  )}

</section>

    </main>
  )
}

export default DetalleProducto
