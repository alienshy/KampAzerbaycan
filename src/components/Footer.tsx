import { Link } from 'react-router-dom'
import { CONTACT } from '../config'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand">
            <img src="/img/logo.png" alt="" />
            <span>KampAzərbaycan</span>
          </Link>
          <p>
            Düzgün yerdə kamp qurub istirahət etmək hər kəsin arzusudur. Gedəcəyin yeri əvvəlcədən
            araşdırmaq istəyirsənsə, gecikmədən bizə qoşul.
          </p>
        </div>
        <div>
          <h3>Naviqasiya</h3>
          <Link to="/">Ana Səhifə</Link>
          <Link to="/services">Xidmətlər və Kateqoriyalar</Link>
          <Link to="/gallery">Qalereya</Link>
          <Link to="/about">Haqqımızda və Əlaqə</Link>
        </div>
        <div>
          <h3>Əlaqə</h3>
          <a href={CONTACT.phoneLink}><i className="bi bi-telephone" /> {CONTACT.phone}</a>
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer"><i className="bi bi-instagram" /> Instagram</a>
        </div>
        <div>
          <h3>İş saatları</h3>
          <p><i className="bi bi-clock" /> Bazar ertəsi – Cümə: 07:00–17:00</p>
          <p><i className="bi bi-clock" /> Şənbə: 09:00–15:00</p>
        </div>
      </div>
      <p className="copyright">© 2024–2026 AlienSh Company. Bütün hüquqlar qorunur.</p>
    </footer>
  )
}
