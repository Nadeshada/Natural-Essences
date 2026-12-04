import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function PanelCliente({ setPagina }) {
  const [usuario, setUsuario] = useState(null)
  const [nombre, setNombre] = useState('')
  const [editando, setEditando] = useState(false)
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    async function obtenerUsuario() {
      const { data, error } = await supabase.auth.getUser()

      if (error || !data.user) {
        setPagina('login')
        return
      }

      setUsuario(data.user)
      setNombre(data.user.user_metadata?.nombre_completo || '')
      setCargando(false)
    }

    obtenerUsuario()
  }, [setPagina])

  async function guardarCambios(e) {
    e.preventDefault()

    if (!nombre.trim()) {
      alert('Ingresa tu nombre.')
      return
    }

    setGuardando(true)

    const { data, error } = await supabase.auth.updateUser({
      data: {
        nombre_completo: nombre.trim()
      }
    })

    setGuardando(false)

    if (error) {
      alert('No se pudieron guardar los cambios: ' + error.message)
      return
    }

    setUsuario(data.user)
    setNombre(data.user.user_metadata?.nombre_completo || '')
    setEditando(false)

    alert('¡Tus datos se actualizaron correctamente!')
  }

  async function cerrarSesion() {
    const { error } = await supabase.auth.signOut()

    if (error) {
      alert('No se pudo cerrar la sesión.')
      return
    }

    setPagina('inicio')
  }

  if (cargando) {
    return <p>Cargando tu cuenta...</p>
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

        <h1>Mi cuenta</h1>
        <p>¡Bienvenido a Natural Essence'S! 🌿</p>

        <div className="datos-cliente">
          <h3>Mis datos</h3>

          {editando ? (
            <form onSubmit={guardarCambios}>
              <label>Nombre completo</label>

              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />

              <p>
                <strong>Correo:</strong> {usuario.email}
              </p>

              <button
                type="submit"
                className="btn-login"
                disabled={guardando}
              >
                {guardando ? 'Guardando...' : 'Guardar cambios'}
              </button>

              <button
                type="button"
                className="btn-volver"
                onClick={() => {
                  setNombre(usuario.user_metadata?.nombre_completo || '')
                  setEditando(false)
                }}
              >
                Cancelar
              </button>
            </form>
          ) : (
            <>
              <p>
                <strong>Nombre:</strong> {nombre || 'Cliente'}
              </p>

              <p>
                <strong>Correo:</strong> {usuario.email}
              </p>

              <button
                className="btn-ir-registro"
                onClick={() => setEditando(true)}
              >
                Editar mis datos
              </button>
            </>
          )}
        </div>

        <button
          className="btn-login"
          onClick={() => setPagina('favoritos')}
        >
          Mis favoritos
        </button>

        <button
          className="btn-volver"
          onClick={cerrarSesion}
        >
          Cerrar sesión
        </button>

      </section>
    </main>
  )
}

export default PanelCliente
