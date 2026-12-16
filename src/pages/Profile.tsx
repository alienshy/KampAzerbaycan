import { useCallback, useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth'
import PlaceForm from '../components/PlaceForm'
import { supabase } from '../lib/supabase'
import type { Place } from '../lib/types'

export default function Profile() {
  const { user, ready } = useAuth()
  const userId = user?.id
  const [places, setPlaces] = useState<Place[]>([])

  const load = useCallback(async () => {
    if (!userId) return
    const { data } = await supabase.from('kamp_places').select('*').eq('created_by', userId).order('id')
    setPlaces((data ?? []) as Place[])
  }, [userId])

  useEffect(() => {
    load()
  }, [load])

  if (!ready) return <p className="state">Yüklənir...</p>
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="section container">
      <div className="panel user">
        <i className="bi bi-person-square" />
        <div>
          <h1>{user.user_metadata.name || 'İstifadəçi'}</h1>
          <p>{user.email}</p>
        </div>
      </div>
      <div className="split">
        <div className="panel">
          <h2>Yeni kamp yeri təklif edin</h2>
          <PlaceForm onSaved={load} />
        </div>
        <div className="panel">
          <h2>Xəritə linkini necə götürməli?</h2>
          <iframe
            className="video"
            src="https://www.youtube.com/embed/8qswU360weQ"
            title="Google xəritə kodunun götürülməsi"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
          />
          <h2>Təkliflərim</h2>
          {!places.length && <p>Hələ təklifiniz yoxdur.</p>}
          {places.map((place) => (
            <p key={place.id} className="list-row">
              <span>{place.name}, {place.location}</span>
              <span className={`badge ${place.status}`}>{place.status === 'approved' ? 'Təsdiqlənib' : 'Gözləyir'}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
