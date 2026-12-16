import { topPlaces } from '../data/content'

export default function Services() {
  return (
    <div className="section container">
      <h1 className="page-title">Kamp yerləri: Top 6</h1>
      <div className="grid">
        {topPlaces.map((item) => (
          <article key={item.title} className="card">
            <div className="card-image">
              <img src={item.image} alt={item.title} loading="lazy" />
              {item.source && (
                <a className="credit" href={item.source} target="_blank" rel="noreferrer">{item.credit}</a>
              )}
            </div>
            <div className="card-body">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="panel story">
        <h2>Xüsusi Yaradıcılıq Kampı</h2>
        <p>
          Xoş gəlmisiniz! Xüsusi Yaradıcılıq Kampı təbiət qoynunda unikal təcrübələr və səhnə
          performansları üçün platformadır. Burada müxtəlif yaşda insanlara təbiətin gözəlliyini,
          yaradıcı səhnə təcrübəsini və maraqlı macəraları təqdim edirik.
        </p>
        <p>
          Kamplarımız böyük şəhərlərin səs-küyündən uzaqda, təbii mühitdə yerləşir. Hər kamp
          təbiətlə bütünləşməyinizə və yaradıcı bacarığınızı üzə çıxarmağınıza kömək edir.
        </p>
        <p>
          Təbiətdə özünüzü ifadə etmək və maraqlı insanlarla tanış olmaq istəyirsinizsə, bu kamp
          sizin üçündür. Qeydiyyat və əlavə məlumat üçün bizimlə əlaqə saxlayın.
        </p>
      </div>
    </div>
  )
}
