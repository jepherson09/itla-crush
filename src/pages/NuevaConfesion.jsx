import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import { useNavigate } from 'react-router-dom'

export default function NuevaConfesion() {
  const [usuarios, setUsuarios] = useState([])
  const [destinatario, setDestinatario] = useState('')
  const [destinatarioManual, setDestinatarioManual] = useState('')
  const [cuerpo, setCuerpo] = useState('')
  const [esPublica, setEsPublica] = useState(true)
  const [esAnonima, setEsAnonima] = useState(false)
  const [error, setError] = useState('')
  const [exito, setExito] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession()
      if (!data.session) navigate('/login')
      const { data: u } = await supabase.from('profiles').select('usuario')
      setUsuarios(u || [])
    }
    init()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const { data: sd } = await supabase.auth.getSession()
    const user = sd.session?.user
    if (!user) return navigate('/login')
    const { data: perfil } = await supabase.from('profiles').select('usuario').eq('id', user.id).single()
    const dest = destinatario === 'OTRO' ? destinatarioManual : destinatario
    const { error: err } = await supabase.from('confesiones').insert({
      autor_id: user.id,
      autor_usuario: esAnonima ? null : perfil?.usuario,
      destinatario: dest,
      cuerpo,
      es_publica: esPublica,
      es_anonima: esAnonima
    })
    if (err) setError('Error: ' + err.message)
    else { setExito(true); setTimeout(() => navigate('/'), 2000) }
  }

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', padding: '30px', background: '#fff0f5', borderRadius: '15px' }}>
      <h2 style={{ textAlign: 'center', color: '#ff6b9d' }}>Nueva Confesion de Amor</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {exito && <p style={{ color: 'green' }}>Publicado! Redirigiendo...</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Destinatario</label>
          <select value={destinatario} onChange={e => setDestinatario(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ff6b9d', marginTop: '5px' }}>
            <option value=''>-- Selecciona --</option>
            {usuarios.map(u => <option key={u.usuario} value={u.usuario}>{u.usuario}</option>)}
            <option value='OTRO'>OTRO</option>
          </select>
        </div>
        {destinatario === 'OTRO' && (
          <div style={{ marginBottom: '15px' }}>
            <label>Nombre de tu crush</label>
            <input type='text' value={destinatarioManual} onChange={e => setDestinatarioManual(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ff6b9d', marginTop: '5px' }} />
          </div>
        )}
        <div style={{ marginBottom: '15px' }}>
          <label>Tu declaracion</label>
          <textarea value={cuerpo} onChange={e => setCuerpo(e.target.value)} required rows={5} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ff6b9d', marginTop: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input type='checkbox' checked={esPublica} onChange={e => setEsPublica(e.target.checked)} id='pub' />
          <label htmlFor='pub'>Declaracion publica</label>
        </div>
        <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input type='checkbox' checked={esAnonima} onChange={e => setEsAnonima(e.target.checked)} id='anon' />
          <label htmlFor='anon'>Publicar anonimamente</label>
        </div>
        <button type='submit' style={{ width: '100%', padding: '12px', background: '#ff6b9d', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }}>Enviar Confesion</button>
      </form>
    </div>
  )
}
