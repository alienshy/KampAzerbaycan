import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="state">
      <h1>Səhifə tapılmadı</h1>
      <Link to="/" className="btn">Ana səhifəyə qayıt</Link>
    </div>
  )
}
