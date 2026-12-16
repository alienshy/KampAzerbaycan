import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../auth'
import { supabase } from '../lib/supabase'

export default function Register() {
  const { user } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [sending, setSending] = useState(false)

  if (user) return <Navigate to="/profile" replace />

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setSending(true)
    setError('')
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name: name.trim() }, emailRedirectTo: `${window.location.origin}/login` },
    })
    setSending(false)
    if (error) setError('Qeydiyyat alınmadı. Məlumatları yoxlayın və bir az sonra yenidən cəhd edin.')
    else if (!data.session) setDone(true)
  }

  return (
    <div className="section container auth">
      {done ? (
        <div className="panel">
          <h1>E-poçtunuzu yoxlayın</h1>
          <p>{email} ünvanına təsdiq linki göndərildi. Linkə keçdikdən sonra daxil ola bilərsiniz.</p>
          <Link to="/login" className="btn">Girişə keç</Link>
        </div>
      ) : (
        <form className="panel form" onSubmit={submit}>
          <h1>Qeydiyyat</h1>
          <label>
            Ad
            <input autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} minLength={2} maxLength={60} required />
          </label>
          <label>
            E-poçt
            <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>
          <label>
            Parol (ən azı 8 simvol)
            <input type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn" disabled={sending}>{sending ? 'Gözləyin...' : 'Qeydiyyatdan keç'}</button>
          <p>Hesabınız var? <Link to="/login">Daxil olun</Link></p>
        </form>
      )}
    </div>
  )
}
