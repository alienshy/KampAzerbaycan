import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import LikeButton from '../components/LikeButton'
import PlaceActions from '../components/PlaceActions'
import { setTitle } from '../lib/pageMeta'
import { supabase } from '../lib/supabase'
import type { Comment } from '../lib/types'
import { usePlaces } from '../lib/usePlaces'

export default function Details() {
  const placeId = Number(useParams().id)
  const { places, counts, mine, loading, error, toggleLike } = usePlaces()
  const [comments, setComments] = useState<Comment[]>([])
  const [name, setName] = useState('')
  const [body, setBody] = useState('')
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)
  const place = places.find((p) => p.id === placeId)

  const loadComments = useCallback(async () => {
    if (!Number.isInteger(placeId)) return
    const { data } = await supabase
      .from('kamp_comments')
      .select('*')
      .eq('place_id', placeId)
      .order('created_at', { ascending: false })
    setComments((data ?? []) as Comment[])
  }, [placeId])

  useEffect(() => {
    loadComments()
  }, [loadComments])

  useEffect(() => {
    if (place) setTitle(`${place.name}, ${place.location}`)
  }, [place])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setSending(true)
    setStatus('')
    const { error } = await supabase
      .from('kamp_comments')
      .insert({ place_id: placeId, author_name: name.trim(), body: body.trim() })
    setSending(false)
    if (error) {
      setStatus('Rəy göndərilmədi. Ad və rəy ən azı 2 hərf olmalıdır.')
      return
    }
    setBody('')
    await loadComments()
  }

  if (loading) return <p className="state">Yüklənir...</p>
  if (error) return <p className="state error">{error}</p>
  if (!place) {
    return (
      <div className="state">
        <p>Bu yer tapılmadı.</p>
        <Link to="/" className="btn">Ana səhifəyə qayıt</Link>
      </div>
    )
  }

  return (
    <div className="section container">
      <div className="details">
        <div>
          <img className="details-image" src={place.image_url} alt={`${place.name}, ${place.location}`} />
          {place.image_source && (
            <p className="photo-source">
              Foto: <a href={place.image_source} target="_blank" rel="noreferrer">{place.image_credit}</a>
            </p>
          )}
          {place.map_url && (
            <iframe
              className="map"
              src={place.map_url}
              title={`${place.name} xəritədə`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          )}
        </div>
        <div>
          <h1>{place.name}</h1>
          <p className="location"><i className="bi bi-geo-alt-fill" /> {place.location}</p>
          <LikeButton
            placeId={place.id}
            likes={counts[place.id] ?? 0}
            liked={mine.includes(place.id)}
            onToggle={toggleLike}
          />
          <PlaceActions place={place} />
          <p className="details-text">{place.info}</p>
        </div>
      </div>

      <div className="comments">
        <form className="panel form" onSubmit={submit}>
          <h2>Rəy əlavə edin</h2>
          <label>
            Adınız
            <input value={name} onChange={(e) => setName(e.target.value)} minLength={2} maxLength={60} required />
          </label>
          <label>
            Rəyiniz
            <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={5} minLength={2} maxLength={500} required />
          </label>
          {status && <p className="error">{status}</p>}
          <button className="btn" disabled={sending}>{sending ? 'Göndərilir...' : 'Göndər'}</button>
        </form>
        <div className="panel">
          <h2>Rəylər ({comments.length})</h2>
          {!comments.length && <p>Hələ rəy yoxdur. İlk rəyi siz yazın.</p>}
          {comments.map((comment) => (
            <article key={comment.id} className="comment">
              <strong><i className="bi bi-person-circle" /> {comment.author_name}</strong>
              <time>{new Date(comment.created_at).toLocaleDateString('az-AZ')}</time>
              <p>{comment.body}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
