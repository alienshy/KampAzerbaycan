import { activities } from '../data/content'

export default function Hobbies() {
  return (
    <div className="section container narrow">
      <h1 className="page-title">Kamp hobbiləri</h1>
      {activities.map((activity) => (
        <article key={activity.slug} id={activity.slug} className="panel hobby">
          <img src={activity.icon} alt="" />
          <div>
            <h2>{activity.title}</h2>
            <p>{activity.text}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
