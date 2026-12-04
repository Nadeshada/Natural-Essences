import { useState } from 'react'
import { supabase } from '../supabase'

function Login({ setPagina }) {
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mostrarContrasena, setMostrarContrasena] = useState(false)
  const [cargando, setCargando] = useState(false)

  async function iniciarSesion(e) {
    e.preventDefault()
    setCargando(true)

    const { error } = await supabase.auth.signInWithPassword({
      email: correo,
      password: contrasena
    })

    setCargando(false)

    if (error) {
      alert('No se pudo iniciar sesión: ' + error.message)
      return
    }

    alert('¡Bienvenido a Natural Essence!')

    setPagina('panel')
  }

  return (
    <main className="pagina-login">
      <section className="login-contenedor">

        <div className="login-logo">
          <img
            src="/imagenes/NATURAL E LOGO.PNG.jpeg"
            alt="Natural Essence's"
          />
        </div>

        <h1>Bienvenido de nuevo</h1>
        <p>Ingresa a tu cuenta de Natural Essence's</p>

        <form onSubmit={iniciarSesion}>

          <label>Correo electrónico</label>
          <input
            type="email"
            placeholder="Ingresa tu correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />

          <label>Contraseña</label>

          <div className="campo-contrasena">
            <input
              type={mostrarContrasena ? 'text' : 'password'}
              placeholder="Ingresa tu contraseña"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />

            <button
              type="button"
              onClick={() => setMostrarContrasena(!mostrarContrasena)}
            >
              {mostrarContrasena ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>

          <button
            type="submit"
            className="btn-login"
            disabled={cargando}
          >
            {cargando ? 'Ingresando...' : 'Iniciar sesión'}
          </button>

        </form>

        <p className="texto-registro">
          ¿Todavía no tienes una cuenta?
        </p>

        <button
          className="btn-ir-registro"
          onClick={() => setPagina('registro')}
        >
          Crear una cuenta
        </button>

        <button
          className="btn-volver"
          onClick={() => setPagina('inicio')}
        >
          Volver al inicio
        </button>

      </section>
    </main>
  )
}

export default Login

