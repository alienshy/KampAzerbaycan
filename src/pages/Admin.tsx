import { useCallback, useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth'
import PlaceForm from '../components/PlaceForm'
import { supabase } from '../lib/supabase'
import type { Comment, Place } from '../lib/types'

export default function Admin() {
  const { user, isAdmin, ready } = useAuth()
  const [places, setPlaces] = useState<Place[]>([])
  const [comments, setComments] = useState<Comment[]>([])
  const [editing, setEditing] = useState<Place | null>(null)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    const [placeRows, commentRows] = await Promise.all([
      supabase.from('kamp_places').select('*').order('id'),
      supabase.from('kamp_comments').select('*').order('created_at', { ascending: false }),
    ])
    setPlaces((placeRows.data ?? []) as Place[])
    setComments((commentRows.data ?? []) as Comment[])
  }, [])

  useEffect(() => {
    if (isAdmin) load()
  }, [isAdmin, load])

  if (!ready) return <p className="state">Yüklənir...</p>
  if (!user) return <Navigate to="/login" replace state={{ from: '/admin' }} />
  if (!isAdmin) return <p className="state">Bu səhifə yalnız admin üçündür.</p>

  const run = async (action: PromiseLike<{ error: unknown }>) => {
    setError('')
    const result = await action
    if (result.error) setError('Əməliyyat alınmadı.')
    await load()
  }

  const approve = (id: number) => run(supabase.from('kamp_places').update({ status: 'approved' }).eq('id', id))

  const removePlace = (place: Place) => {
    if (!window.confirm(`"${place.name}, ${place.location}" silinsin?`)) return
    run(supabase.from('kamp_places').delete().eq('id', place.id))
  }

  const removeComment = (id: number) => {
    if (!window.confirm('Bu rəy silinsin?')) return
    run(supabase.from('kamp_comments').delete().eq('id', id))
  }

  const pending = places.filter((p) => p.status === 'pending')
  const approved = places.filter((p) => p.status === 'approved')

  return (
    <div className="section container">
      <h1 className="page-title">Admin paneli</h1>
      {error && <p className="state error">{error}</p>}

      <div className="panel">
        <h2>Gözləyən təkliflər ({pending.length})</h2>
        {!pending.length && <p>Gözləyən təklif yoxdur.</p>}
        {pending.map((place) => (
          <div key={place.id} className="list-row">
            <img src={place.image_url} alt="" />
            <span><strong>{place.name}, {place.location}</strong><br />{place.info}</span>
            <button className="btn" onClick={() => approve(place.id)}>Təsdiqlə</button>
            <button className="btn btn-danger" onClick={() => removePlace(place)}>Sil</button>
          </div>
        ))}
      </div>

      <div className="split">
        <div className="panel">
          <h2>{editing ? 'Yeri redaktə et' : 'Yeni yer əlavə et'}</h2>
          <PlaceForm
            key={editing?.id ?? 'new'}
            place={editing ?? undefined}
            onSaved={() => {
              setEditing(null)
              load()
            }}
            onCancel={editing ? () => setEditing(null) : undefined}
          />
        </div>
        <div className="panel">
          <h2>Kamp yerləri ({approved.length})</h2>
          {approved.map((place) => (
            <div key={place.id} className="list-row">
              <img src={place.image_url} alt="" />
              <span>{place.name}, {place.location}</span>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setEditing(place)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                Dəyiş
              </button>
              <button className="btn btn-danger" onClick={() => removePlace(place)}>Sil</button>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h2>Rəylər ({comments.length})</h2>
        {comments.map((comment) => (
          <div key={comment.id} className="list-row">
            <span>
              <strong>{comment.author_name}</strong> · {places.find((p) => p.id === comment.place_id)?.name}
              <br />
              {comment.body}
            </span>
            <button className="btn btn-danger" onClick={() => removeComment(comment.id)}>Sil</button>
          </div>
        ))}
      </div>
    </div>
  )
}
