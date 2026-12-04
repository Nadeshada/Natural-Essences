function Carrito({ carrito, setCarrito, setPagina }) {

  const total = carrito.reduce(
    (suma, producto) =>
      suma + Number(producto.precio.replace('S/', '').trim()) * producto.cantidad,
    0
  )

  function eliminarProducto(id) {
    setCarrito(carrito.filter(producto => producto.id !== id))
  }

  return (
    <main className="carrito">
      <h1>Mi carrito de compras</h1>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          {carrito.map(producto => (
            <article key={producto.id} className="producto-carrito">
              <img src={producto.imagen} alt={producto.categoria} />

              <div>
                <h3>{producto.categoria}</h3>
                <p>{producto.ingredientes}</p>
                <p>Precio: {producto.precio}</p>
                <p>Cantidad: {producto.cantidad}</p>
                <button onClick={() => eliminarProducto(producto.id)}>
                  Eliminar
                </button>
              </div>
            </article>
          ))}

          <h2>Total: S/ {total.toFixed(2)}</h2>
        </>
      )}

      <button onClick={() => setPagina('tienda')}>
        Seguir comprando
      </button>
    </main>
  )
}

export default Carrito
