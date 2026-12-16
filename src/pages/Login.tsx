import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../auth'
import { supabase } from '../lib/supabase'

export default function Login() {
  const { user } = useAuth()
  const from = (useLocation().state as { from?: string } | null)?.from ?? '/profile'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  if (user) return <Navigate to={from} replace />

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setSending(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setSending(false)
    if (!error) return
    setError(
      error.code === 'email_not_confirmed'
        ? 'Əvvəlcə e-poçtunuza gələn təsdiq linkinə keçin.'
        : 'E-poçt və ya parol yanlışdır.',
    )
  }

  return (
    <div className="section container auth">
      <form className="panel form" onSubmit={submit}>
        <h1>Giriş</h1>
        <label>
          E-poçt
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Parol
          <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" disabled={sending}>{sending ? 'Gözləyin...' : 'Daxil ol'}</button>
        <p>Hesabınız yoxdur? <Link to="/register">Qeydiyyatdan keçin</Link></p>
      </form>
    </div>
  )
}
