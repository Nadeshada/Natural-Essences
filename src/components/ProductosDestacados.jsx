import { useState } from 'react'

function ProductosDestacados({ favoritos, setFavoritos, setPagina }) {
  const [efectoId, setEfectoId] = useState(null)

  const productos = [
    {
      id: 4,
      categoria: "Energía",
      ingredientes: "Té verde y Ginseng",
      beneficio: "Energizante",
      precio: "S/ 12.00",
      imagen: "/imagenes/energia1.jpeg"
    },
    {
      id: 2,
      categoria: "Digestión",
      ingredientes: "Menta y Anís",
      beneficio: "Digestivo",
      precio: "S/ 12.00",
      imagen: "/imagenes/digestion1.jpeg"
    },
    {
      id: 16,
      categoria: "Frutales",
      ingredientes: "Fresa, Manzanilla y Manzana",
      beneficio: "Aromático",
      precio: "S/ 25.00",
      imagen: "/imagenes/frutal1.jpeg"
    }
  ]

  function alternarFavorito(producto) {
    const yaExiste = favoritos.some(item => item.id === producto.id)

    if (yaExiste) {
      setFavoritos(favoritos.filter(item => item.id !== producto.id))
    } else {
      setFavoritos([...favoritos, producto])
      setEfectoId(producto.id)

      setTimeout(() => {
        setEfectoId(null)
      }, 1100)
    }
  }

  return (
    <section className="destacados">
      <h2>Productos Destacados</h2>

      <div className="contenedor-productos">
        {productos.map(producto => {
          const esFavorito = favoritos.some(
            item => item.id === producto.id
          )

          const animando = efectoId === producto.id

          return (
            <article className="producto" key={producto.id}>
              <img src={producto.imagen} alt={producto.categoria} />

              <button
                className={`btn-favorito ${esFavorito ? 'favorito-activo' : ''} ${animando ? 'corazon-animado' : ''}`}
                onClick={() => alternarFavorito(producto)}
                title={esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}
                aria-label={esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}
              >
                <span className="corazon-icono">
                  ♥
                </span>

                {animando && (
                  <span className="corazones-flotantes" aria-hidden="true">
                    <span>♥</span>
                    <span>♥</span>
                    <span>♥</span>
                  </span>
                )}
              </button>

              <h3>{producto.categoria}</h3>
              <p>{producto.ingredientes}</p>
              <p>{producto.beneficio}</p>
              <p>{producto.precio}</p>

              <button onClick={() => setPagina('tienda')}>
                Ver productos
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ProductosDestacados
