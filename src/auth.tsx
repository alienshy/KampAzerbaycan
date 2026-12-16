import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'

type AuthState = {
  user: User | null
  isAdmin: boolean
  ready: boolean
}

const AuthContext = createContext<AuthState>({ user: null, isAdmin: false, ready: false })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [sessionReady, setSessionReady] = useState(false)
  const [adminCheck, setAdminCheck] = useState<{ userId: string; isAdmin: boolean } | null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      setSessionReady(true)
    })
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const userId = user?.id

  useEffect(() => {
    if (!userId) return
    supabase
      .from('kamp_admins')
      .select('email')
      .limit(1)
      .then(({ data }) => setAdminCheck({ userId, isAdmin: Boolean(data?.length) }))
  }, [userId])

  const checked = !userId || adminCheck?.userId === userId
  const isAdmin = Boolean(userId && adminCheck?.userId === userId && adminCheck.isAdmin)

  return (
    <AuthContext.Provider value={{ user, isAdmin, ready: sessionReady && checked }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
