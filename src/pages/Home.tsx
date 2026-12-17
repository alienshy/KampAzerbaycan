import { useCallback, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PlaceCard from '../components/PlaceCard'
import VideoModal from '../components/VideoModal'
import { activities } from '../data/content'
import { usePlaces } from '../lib/usePlaces'

const PAGE_SIZE = 6

export default function Home() {
  const { places, counts, mine, loading, error, toggleLike } = usePlaces()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('default')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [video, setVideo] = useState(false)
  const closeVideo = useCallback(() => setVideo(false), [])

  const visible = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase('az')
    const list = places.filter((p) => `${p.name} ${p.location}`.toLocaleLowerCase('az').includes(needle))
    if (sort === 'a-z') list.sort((a, b) => a.name.localeCompare(b.name, 'az'))
    if (sort === 'z-a') list.sort((a, b) => b.name.localeCompare(a.name, 'az'))
    if (sort === 'likes') list.sort((a, b) => (counts[b.id] ?? 0) - (counts[a.id] ?? 0))
    return list
  }, [places, counts, query, sort])

  const hasLikes = places.some((p) => counts[p.id])
  const featured = [...places]
    .sort((a, b) => (hasLikes ? (counts[b.id] ?? 0) - (counts[a.id] ?? 0) : b.id - a.id))
    .slice(0, 3)

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="frame">
            <img src="/img/hero.jpg" alt="Dağlara tərəf gedən turist" />
          </div>
          <div>
            <h1>
              Seçimini et
              <span>Anı yaşa!</span>
            </h1>
            <p>Azərbaycanda ilk dəfədir ki, kamp yerlərini tapmaqda çətinlik çəkmirik!</p>
            <div className="hero-actions">
              <a href="#places" className="btn btn-large">
                <i className="bi bi-arrow-right-circle-fill" /> Ətraflı
              </a>
              <button className="play" aria-label="Videonu aç" onClick={() => setVideo(true)}>
                <i className="bi bi-play-fill" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="places" className="section container">
        <h2>Lüks düşərgə ilə xoşbəxtliyinizi tapın</h2>
        <p className="lead">Düzgün istirahət və uyğun düşərgə avadanlığından yararlanmağın vaxtı deyilmi?</p>
        <div className="filters">
          <input
            type="search"
            placeholder="Axtar..."
            aria-label="Kamp yeri axtar"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select aria-label="Sıralama" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Standart</option>
            <option value="a-z">A-dan Z-yə</option>
            <option value="z-a">Z-dən A-ya</option>
            <option value="likes">Ən çox bəyənilən</option>
          </select>
        </div>
        {loading && <p className="state">Yüklənir...</p>}
        {error && <p className="state error">{error}</p>}
        {!loading && !error && !visible.length && <p className="state">Heç nə tapılmadı.</p>}
        <div className="grid">
          {visible.slice(0, limit).map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              likes={counts[place.id] ?? 0}
              liked={mine.includes(place.id)}
              onToggleLike={toggleLike}
            />
          ))}
        </div>
        <div className="more">
          {limit < visible.length && (
            <button className="btn" onClick={() => setLimit(limit + PAGE_SIZE)}>Daha çox</button>
          )}
          {limit > PAGE_SIZE && (
            <button className="btn btn-ghost" onClick={() => setLimit(PAGE_SIZE)}>Daha az</button>
          )}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="band">
          <div className="container">
            <h2>{hasLikes ? 'Ən çox bəyənilən yerlər' : 'Yeni əlavə edilən yerlər'}</h2>
            <p className="lead">{hasLikes ? 'İstifadəçilərin seçimi' : 'Siyahıya son qoşulanlar'}</p>
            <div className="grid">
              {featured.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  likes={counts[place.id] ?? 0}
                  liked={mine.includes(place.id)}
                  onToggleLike={toggleLike}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="cta">
        <div className="container">
          <h2>Böyük açıq hava və müasir lüksün birləşdiyi yer</h2>
          <p>İndi saytın istifadəçisi olun və düşərgəyə gedən yolda vaxtınızı itirməyin.</p>
          <Link to="/register" className="btn btn-large">
            <i className="bi bi-arrow-right-circle-fill" /> Qoşulun
          </Link>
        </div>
      </section>

      <section className="section container">
        <h2>Təbiətin zərifliklə görüşdüyü yer</h2>
        <p className="lead">Düzgün seçim, düzgün istirahət</p>
        <div className="activities">
          {activities.map((activity) => (
            <article key={activity.slug} className="activity">
              <img src={activity.icon} alt="" />
              <h3>{activity.title}</h3>
              <p>{activity.short}</p>
              <Link to={`/hobbies#${activity.slug}`}>Ətraflı <i className="bi bi-arrow-right" /></Link>
            </article>
          ))}
        </div>
      </section>

      {video && <VideoModal onClose={closeVideo} />}
    </>
  )
}
