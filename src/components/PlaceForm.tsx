import { useState, type FormEvent } from 'react'
import { useAuth } from '../auth'
import { IMAGE_BUCKET } from '../config'
import { supabase } from '../lib/supabase'
import type { Place } from '../lib/types'

type Props = {
  place?: Place
  onSaved: () => void
  onCancel?: () => void
}

const MAP_PREFIX = 'https://www.google.com/maps/embed?'
const TYPES: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }
const MAX_SIZE = 5 * 1024 * 1024

export default function PlaceForm({ place, onSaved, onCancel }: Props) {
  const { user, isAdmin } = useAuth()
  const [name, setName] = useState(place?.name ?? '')
  const [location, setLocation] = useState(place?.location ?? '')
  const [info, setInfo] = useState(place?.info ?? '')
  const [map, setMap] = useState(place?.map_url ?? '')
  const [file, setFile] = useState<File | null>(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    setError('')
    setMessage('')

    const mapUrl = (map.match(/src="([^"]+)"/)?.[1] ?? map).trim()
    if (mapUrl && !mapUrl.startsWith(MAP_PREFIX)) {
      setError('Xəritə üçün Google Maps → Paylaş → Xəritəni yerləşdir kodunu yapışdırın.')
      return
    }
    if (file && (!TYPES[file.type] || file.size > MAX_SIZE)) {
      setError('Şəkil JPG, PNG və ya WEBP olmalı və 5 MB-dan böyük olmamalıdır.')
      return
    }
    if (!file && !place) {
      setError('Şəkil əlavə edin.')
      return
    }

    setSending(true)
    let imageUrl = place?.image_url ?? ''
    if (file && user) {
      const path = `${user.id}/${crypto.randomUUID()}.${TYPES[file.type]}`
      const upload = await supabase.storage.from(IMAGE_BUCKET).upload(path, file, { contentType: file.type })
      if (upload.error) {
        setSending(false)
        setError('Şəkil yüklənmədi. Yenidən cəhd edin.')
        return
      }
      imageUrl = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path).data.publicUrl
    }

    const values = {
      name: name.trim(),
      location: location.trim(),
      info: info.trim(),
      map_url: mapUrl,
      image_url: imageUrl,
      ...(file ? { image_credit: '', image_source: '' } : {}),
    }
    const result = place
      ? await supabase.from('kamp_places').update(values).eq('id', place.id)
      : await supabase.from('kamp_places').insert({ ...values, status: isAdmin ? 'approved' : 'pending' })
    setSending(false)

    if (result.error) {
      setError('Yadda saxlanmadı. Bütün xanaları yoxlayın.')
      return
    }
    if (!place) {
      form.reset()
      setName('')
      setLocation('')
      setInfo('')
      setMap('')
      setFile(null)
      setMessage(isAdmin ? 'Yer əlavə edildi.' : 'Təklifiniz göndərildi. Admin təsdiqləyəndən sonra görünəcək.')
    }
    onSaved()
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>
        Bölgə
        <input value={name} onChange={(e) => setName(e.target.value)} minLength={2} maxLength={60} required />
      </label>
      <label>
        Məkan
        <input value={location} onChange={(e) => setLocation(e.target.value)} minLength={2} maxLength={80} required />
      </label>
      <label>
        Ətraflı
        <textarea value={info} onChange={(e) => setInfo(e.target.value)} rows={5} minLength={5} maxLength={3000} required />
      </label>
      <label>
        Google xəritə kodu və ya linki
        <input value={map} onChange={(e) => setMap(e.target.value)} placeholder='<iframe src="https://www.google.com/maps/embed?...' />
      </label>
      <label>
        {place ? 'Yeni şəkil (istəyə görə)' : 'Şəkil'}
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </label>
      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}
      <div className="row">
        <button className="btn" disabled={sending}>{sending ? 'Gözləyin...' : 'Yadda saxla'}</button>
        {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Ləğv et</button>}
      </div>
    </form>
  )
}
