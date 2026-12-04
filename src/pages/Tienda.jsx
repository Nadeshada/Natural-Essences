import { useState, useEffect } from 'react'

function Tienda({ setPagina, setProductoSeleccionado, busqueda, setBusqueda }) {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos')
  const [paginaActual, setPaginaActual] = useState(1)

  const productosPorPagina = 3

  const categorias = [
    'Todos',
    'Calma',
    'Energía',
    'Digestión',
    'Sueño',
    'Inmunidad',
    'Desintoxicación',
    'Frutales'
  ]

  const productos = [
    // CALMA
    { id: 1, categoria: 'Calma', ingredientes: 'Manzanilla y Lavanda', beneficio: 'Relajante', precio: 'S/ 12.00', imagen: '/imagenes/calma1.jpeg' },
    { id: 2, categoria: 'Calma', ingredientes: 'Toronjil y Tilo', beneficio: 'Relajante', precio: 'S/ 10.00', imagen: '/imagenes/calma2.jpeg' },
    { id: 3, categoria: 'Calma', ingredientes: 'Pasiflora, Manzanilla y Lavanda', beneficio: 'Relajante', precio: 'S/ 12.00', imagen: '/imagenes/calma1.jpeg' },

    // ENERGÍA
    { id: 4, categoria: 'Energía', ingredientes: 'Té verde y Ginseng', beneficio: 'Energizante', precio: 'S/ 12.00', imagen: '/imagenes/energia1.jpeg' },
    { id: 5, categoria: 'Energía', ingredientes: 'Yerba Mate y Guaraná', beneficio: 'Energizante', precio: 'S/ 15.00', imagen: '/imagenes/energia2.jpeg' },
    { id: 6, categoria: 'Energía', ingredientes: 'Jengibre, Té verde y Limón', beneficio: 'Energizante', precio: 'S/ 16.00', imagen: '/imagenes/energia1.jpeg' },

    // INMUNIDAD
    { id: 7, categoria: 'Inmunidad', ingredientes: 'Jengibre y Cúrcuma', beneficio: 'Antioxidante y Antiinflamatorio', precio: 'S/ 16.00', imagen: '/imagenes/inmunidad1.jpeg' },
    { id: 8, categoria: 'Inmunidad', ingredientes: 'Té Verde, Limón y Miel', beneficio: 'Antioxidante y Antiinflamatorio', precio: 'S/ 20.00', imagen: '/imagenes/inmunidad1.jpeg' },
    { id: 9, categoria: 'Inmunidad', ingredientes: 'Eucalipto, Jengibre y Miel', beneficio: 'Antioxidante y Antiinflamatorio', precio: 'S/ 20.00', imagen: '/imagenes/inmunidad1.jpeg' },

    // DESINTOXICACIÓN
    { id: 10, categoria: 'Desintoxicación', ingredientes: 'Diente de León y Jengibre', beneficio: 'Depurativo', precio: 'S/ 20.00', imagen: '/imagenes/depurativo1.jpeg' },
    { id: 11, categoria: 'Desintoxicación', ingredientes: 'Té verde e Hibisco', beneficio: 'Depurativo', precio: 'S/ 20.00', imagen: '/imagenes/depurativo1.jpeg' },
    { id: 12, categoria: 'Desintoxicación', ingredientes: 'Cola de Caballo, Limón y Jengibre', beneficio: 'Depurativo', precio: 'S/ 20.00', imagen: '/imagenes/depurativo1.jpeg' },

    // SUEÑO
    { id: 13, categoria: 'Sueño', ingredientes: 'Manzanilla y Valeriana', beneficio: 'Conciliación del sueño', precio: 'S/ 18.00', imagen: '/imagenes/sueño1.jpeg' },
    { id: 14, categoria: 'Sueño', ingredientes: 'Pasiflora y Tilo', beneficio: 'Conciliación del sueño', precio: 'S/ 18.00', imagen: '/imagenes/sueño1.jpeg' },
    { id: 15, categoria: 'Sueño', ingredientes: 'Lavanda, Manzanilla y Valeriana', beneficio: 'Conciliación del sueño', precio: 'S/ 18.00', imagen: '/imagenes/sueño1.jpeg' },

    // FRUTALES
    { id: 16, categoria: 'Frutales', ingredientes: 'Fresa, Manzanilla y Manzana', beneficio: 'Aromático', precio: 'S/ 25.00', imagen: '/imagenes/frutal1.jpeg' },
    { id: 17, categoria: 'Frutales', ingredientes: 'Naranja, Canela y Clavo', beneficio: 'Aromático', precio: 'S/ 25.00', imagen: '/imagenes/frutal2.jpeg' },
    { id: 18, categoria: 'Frutales', ingredientes: 'Piña, Jengibre y Menta', beneficio: 'Aromático', precio: 'S/ 25.00', imagen: '/imagenes/frutal1.jpeg' }
  ]

  // Organizar los productos mezclando categorías
  const productosIntercalados = []

  const categoriasConProductos = categorias.filter(categoria =>
    categoria !== 'Todos' &&
    productos.some(producto => producto.categoria === categoria)
  )

  for (let i = 0; i < 3; i++) {
    categoriasConProductos.forEach(categoria => {
      const producto = productos.find(
        producto =>
          producto.categoria === categoria &&
          productos.filter(p => p.categoria === categoria).indexOf(producto) === i
      )

      if (producto) {
        productosIntercalados.push(producto)
      }
    })
  }

  // Normalizar texto para permitir búsquedas con o sin tildes
  const normalizar = texto =>
    texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

  // Filtrar productos por categoría y búsqueda
  const productosFiltrados = (
    categoriaActiva === 'Todos' ? productosIntercalados : productos
  ).filter(producto => {
    const coincideCategoria =
      categoriaActiva === 'Todos' ||
      producto.categoria === categoriaActiva

    const textoBusqueda = normalizar(busqueda.trim())

    const coincideBusqueda =
      normalizar(producto.categoria).includes(textoBusqueda) ||
      normalizar(producto.ingredientes).includes(textoBusqueda) ||
      normalizar(producto.beneficio).includes(textoBusqueda)

    return coincideCategoria && coincideBusqueda
  })

  // Reiniciar paginación al cambiar categoría o búsqueda
  useEffect(() => {
    setPaginaActual(1)
  }, [categoriaActiva, busqueda])

  const totalPaginas = Math.ceil(
    productosFiltrados.length / productosPorPagina
  )

  const indiceInicial = (paginaActual - 1) * productosPorPagina

  const productosPagina = productosFiltrados.slice(
    indiceInicial,
    indiceInicial + productosPorPagina
  )

  return (
    <main className="tienda">

      <div className="encabezado-tienda">
        <h1>Nuestra Tienda</h1>
        <p>Descubre nuestras infusiones naturales.</p>
      </div>

      <div className="contenido-tienda">

        <aside className="panel-categorias">
          <h2>Categorías</h2>

          {categorias.map(categoria => (
            <button
              key={categoria}
              className={categoriaActiva === categoria ? 'activo' : ''}
              onClick={() => setCategoriaActiva(categoria)}
            >
              {categoria}
            </button>
          ))}
        </aside>

        <section className="zona-productos">

          {productosFiltrados.length > 0 ? (
            <>
              <div className="catalogo-productos">

                {productosPagina.map(producto => (
                  <article className="producto-tienda" key={producto.id}>

                    <img
                      src={producto.imagen}
                      alt={`Infusión de ${producto.categoria}`}
                    />

                    <h3>{producto.categoria}</h3>
                    <p>{producto.ingredientes}</p>
                    <p>{producto.beneficio}</p>
                    <p className="precio-producto">{producto.precio}</p>

                    <button onClick={() => {
                      setProductoSeleccionado(producto)
                      setPagina('detalle')
                    }}>
                      Ver detalle
                    </button>

                  </article>
                ))}

              </div>

              <div className="paginacion">

                <button
                  disabled={paginaActual === 1}
                  onClick={() => setPaginaActual(paginaActual - 1)}
                >
                  ← Anterior
                </button>

                <span>
                  Página {paginaActual} de {totalPaginas}
                </span>

                <button
                  disabled={paginaActual === totalPaginas}
                  onClick={() => setPaginaActual(paginaActual + 1)}
                >
                  Siguiente →
                </button>

              </div>
            </>
          ) : (
            <div className="sin-resultados">
              <h2>No encontramos ese producto 🌿</h2>

              <p>
                No encontramos infusiones relacionadas con
                «{busqueda.trim()}».
              </p>

              <p>Prueba con otro ingrediente o consulta nuestro catálogo.</p>

              <button onClick={() => {
                setBusqueda('')
                setCategoriaActiva('Todos')
                setPaginaActual(1)
              }}>
                Ver todos los productos
              </button>
            </div>
          )}

        </section>
      </div>

    </main>
  )
}

export default Tienda
