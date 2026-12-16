import { Link } from 'react-router-dom'
import type { Place } from '../lib/types'
import LikeButton from './LikeButton'

type Props = {
  place: Place
  likes: number
  liked: boolean
  onToggleLike: (id: number) => void
}

export default function PlaceCard({ place, likes, liked, onToggleLike }: Props) {
  return (
    <article className="card">
      <Link to={`/places/${place.id}`} className="card-image">
        <img src={place.image_url} alt={`${place.name}, ${place.location}`} loading="lazy" />
        {place.image_credit && <span className="credit">{place.image_credit}</span>}
      </Link>
      <div className="card-body">
        <h3>{place.name}</h3>
        <p className="location"><i className="bi bi-geo-alt-fill" /> {place.location}</p>
        <div className="card-actions">
          <Link to={`/places/${place.id}`} className="btn">
            <i className="bi bi-arrow-right-circle-fill" /> Ətraflı
          </Link>
          <LikeButton placeId={place.id} likes={likes} liked={liked} onToggle={onToggleLike} />
        </div>
      </div>
    </article>
  )
}
