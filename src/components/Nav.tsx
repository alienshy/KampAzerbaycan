import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'
import { supabase } from '../lib/supabase'

export default function Nav() {
  const { user, isAdmin } = useAuth()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const signOut = async () => {
    await supabase.auth.signOut()
    setOpen(false)
    navigate('/')
  }

  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/img/logo.png" alt="" />
          <span>KampAzərbaycan</span>
        </Link>
        <button className="burger" aria-label="Menyu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i className={open ? 'bi bi-x-lg' : 'bi bi-list'} />
        </button>
        <nav className={open ? 'menu open' : 'menu'} onClick={() => setOpen(false)}>
          <NavLink to="/" end>Ana Səhifə</NavLink>
          <NavLink to="/services">Xidmətlər</NavLink>
          <NavLink to="/gallery">Qalereya</NavLink>
          <NavLink to="/about">Haqqımızda</NavLink>
          {isAdmin && <NavLink to="/admin">Admin</NavLink>}
          {user ? (
            <>
              <NavLink to="/profile" className="menu-user">
                <i className="bi bi-person-circle" />
                {user.user_metadata.name || user.email}
              </NavLink>
              <button className="btn btn-ghost" onClick={signOut}>Çıxış</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Giriş</NavLink>
              <NavLink to="/register" className="btn">Qeydiyyat</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
