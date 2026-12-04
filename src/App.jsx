import Header from './components/Header' 
import './App.css' 
import ProductosDestacados from './components/ProductosDestacados' 
import Footer from './components/Footer' 
import Tienda from './pages/Tienda' 
import { useState } from 'react'
import Nosotros from './pages/Nosotros'
import Contacto from './pages/Contacto'
import DetalleProducto from './pages/DetalleProducto'
import Carrito from './pages/Carrito'
import Favoritos from './pages/Favoritos'
import Login from './pages/Login'
import Registro from './pages/Registro'
import PanelCliente from './pages/PanelCliente'

function App() { 
const [pagina, setPagina] = useState('inicio')
const [productoSeleccionado, setProductoSeleccionado] = useState(null)
const [carrito, setCarrito] = useState([])
const [favoritos, setFavoritos] = useState([])
const [busqueda, setBusqueda] = useState('')
const [paginaAnterior, setPaginaAnterior] = useState('inicio')

function cambiarPagina(nuevaPagina) {
  setPagina(nuevaPagina)

  if (nuevaPagina === 'inicio') {
    setBusqueda('')
  }
}
  return ( 
    <> 
     <Header
  setPagina={cambiarPagina}
  setBusqueda={setBusqueda}
  busqueda={busqueda}
/>


      {pagina === 'inicio' && (
  <>
      {/* VIDEO PRINCIPAL */} 

      <section className="video"> 
        <video autoPlay muted loop playsInline> 
          <source src="/video/BANER VIDEO.mp4" type="video/mp4" /> 

        </video> 

 

        <div className="texto"> 

          <h1>Donde nace la esencia</h1> 

        </div> 

      </section> 

 

      {/* PRESENTACIÓN */} 

      <section className="presentacion"> 

        <h2>Infusiones naturales para tu bienestar</h2> 

 

        <p> 

          En Natural Essence's creemos que cada taza puede convertirse en un momento especial. Por eso, elaboramos infusiones a base de hierbas, flores y frutas seleccionadas cuidadosamente, pensadas para acompañarte en tu día a día. 

          Nuestra colección esta inspirada en la naturaleza y el equilibrio que nos ofrece, creando mezclas que te ayudan a relajarte, recargar energía, mejorar tu salud o simplemente disfrutar de una pausa. 

          Descubre sabores suaves, aromas naturales y combinaciones unicas que transforman lo cotidiano en pequeños rituales de bienestar. 

        </p> 

      </section> 

      <ProductosDestacados
  favoritos={favoritos}
  setFavoritos={setFavoritos}
  setPagina={setPagina}
/> 
        </>
)}

{pagina === 'tienda' && (
  <Tienda
  setPagina={setPagina}
  setProductoSeleccionado={setProductoSeleccionado}
  busqueda={busqueda}
  setBusqueda={setBusqueda}
/>
)}
{pagina === 'nosotros' && <Nosotros />}
{pagina === 'contacto' && <Contacto />}
{pagina === 'login' && (
  <Login setPagina={cambiarPagina} />
)}
{pagina === 'registro' && (
  <Registro setPagina={cambiarPagina} />
)}
{pagina === 'panel' && (
  <PanelCliente setPagina={cambiarPagina} />
)}
{pagina === 'detalle' && (
  <DetalleProducto
    producto={productoSeleccionado}
    carrito={carrito}
    setCarrito={setCarrito}
    favoritos={favoritos}
    setFavoritos={setFavoritos}
  />
)}
{pagina === 'carrito' && (
  <Carrito
    carrito={carrito}
    setCarrito={setCarrito}
    setPagina={setPagina}
  />
)}

{pagina === 'favoritos' && (
  <Favoritos
    favoritos={favoritos}
    setPagina={setPagina}
    setProductoSeleccionado={setProductoSeleccionado}
  />
)}
      <Footer /> 

    </> 

  ) 

} 

 

export default App 
