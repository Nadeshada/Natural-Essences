import { useState } from 'react'
import { supabase } from '../supabase'

function Registro({ setPagina }) {
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [confirmarContrasena, setConfirmarContrasena] = useState('')

  async function registrarUsuario(e) {
    e.preventDefault()

    if (contrasena !== confirmarContrasena) {
      alert('Las contraseñas no coinciden.')
      return
    }

    if (contrasena.length < 8) {
      alert('La contraseña debe tener al menos 8 caracteres.')
      return
    }

    const { error } = await supabase.auth.signUp({
      email: correo,
      password: contrasena,
      options: {
        data: {
          nombre_completo: nombre
        }
      }
    })

    if (error) {
      alert('Error al crear la cuenta: ' + error.message)
      return
    }

    alert('¡Registro exitoso! Revisa tu correo para confirmar tu cuenta.')

    setPagina('login')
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

        <h1>Crear una cuenta</h1>
        <p>Únete a nuestra comunidad natural 🌿</p>

        <form onSubmit={registrarUsuario}>

          <label>Nombre completo</label>
          <input
            type="text"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <label>Correo electrónico</label>
          <input
            type="email"
            placeholder="Tu correo electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />

          <label>Contraseña</label>
          <input
            type="password"
            placeholder="Mínimo 8 caracteres"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            minLength={8}
            required
          />

          <label>Confirmar contraseña</label>
          <input
            type="password"
            placeholder="Repite tu contraseña"
            value={confirmarContrasena}
            onChange={(e) => setConfirmarContrasena(e.target.value)}
            required
          />

          <button type="submit" className="btn-login">
            Crear mi cuenta
          </button>

        </form>

        <p className="texto-registro">
          ¿Ya tienes una cuenta?
        </p>

        <button
          className="btn-ir-registro"
          onClick={() => setPagina('login')}
        >
          Iniciar sesión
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

export default Registro
