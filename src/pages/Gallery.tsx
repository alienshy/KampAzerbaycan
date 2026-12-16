import { Link } from 'react-router-dom'
import { usePlaces } from '../lib/usePlaces'

export default function Gallery() {
  const { places, loading, error } = usePlaces()

  return (
    <div className="section container">
      <h1 className="page-title">Qalereya</h1>
      {loading && <p className="state">Yüklənir...</p>}
      {error && <p className="state error">{error}</p>}
      <div className="gallery">
        {places.map((place) => (
          <Link key={place.id} to={`/places/${place.id}`} className="gallery-item">
            <img src={place.image_url} alt={`${place.name}, ${place.location}`} loading="lazy" />
            <span>
              {place.name}, {place.location}
              {place.image_credit && <small>{place.image_credit}</small>}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
