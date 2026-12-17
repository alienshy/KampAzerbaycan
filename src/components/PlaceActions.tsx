import { useState } from 'react'
import { placeLink } from '../lib/maps'
import type { Place } from '../lib/types'

export default function PlaceActions({ place }: { place: Place }) {
  const [copied, setCopied] = useState(false)
  const link = place.map_url ? placeLink(place.map_url) : ''

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: `${place.name}, ${place.location}`, url })
      else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="place-actions">
      {link && (
        <a className="btn" href={link} target="_blank" rel="noreferrer">
          <i className="bi bi-map" /> Xəritədə aç
        </a>
      )}
      <button type="button" className="btn btn-ghost" onClick={share}>
        <i className={copied ? 'bi bi-check2' : 'bi bi-share'} /> {copied ? 'Link kopyalandı' : 'Paylaş'}
      </button>
    </div>
  )
}
