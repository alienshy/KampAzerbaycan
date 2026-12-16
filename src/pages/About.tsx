import { CONTACT } from '../config'

export default function About() {
  return (
    <div className="section container narrow">
      <h1 className="page-title">Haqqımızda və Əlaqə</h1>
      <div className="panel">
        <h2>Haqqımızda</h2>
        <p>
          KampAzərbaycan Azərbaycanın kamp yerlərini bir araya toplayan saytdır. Yerləri şəkil və
          xəritə ilə görə, rəy yaza və özünüzün bildiyiniz yeri təklif edə bilərsiniz.
        </p>
        <p>KampAzərbaycan AlienSh Company layihəsidir.
        </p>
      </div>
      <div className="panel">
        <h2>Əlaqə</h2>
        <p>Sualınız və ya təklifiniz varsa, bizimlə əlaqə saxlayın.</p>
        <p><i className="bi bi-telephone" /> <a href={CONTACT.phoneLink}>{CONTACT.phone}</a></p>
        <p>
          <i className="bi bi-instagram" />{' '}
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </p>
      </div>
      <div className="panel">
        <h2>Yaradılma tarixi</h2>
        <p>Sayt 2024-cü ildə yaradılıb.</p>
      </div>
    </div>
  )
}
