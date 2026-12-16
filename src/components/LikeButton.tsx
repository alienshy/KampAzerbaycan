import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth'

type Props = {
  placeId: number
  likes: number
  liked: boolean
  onToggle: (id: number) => void
}

export default function LikeButton({ placeId, likes, liked, onToggle }: Props) {
  const { user } = useAuth()
  const navigate = useNavigate()

  return (
    <button
      className={liked ? 'like liked' : 'like'}
      aria-pressed={liked}
      aria-label="Bəyən"
      title={user ? 'Bəyən' : 'Bəyənmək üçün daxil olun'}
      onClick={() => (user ? onToggle(placeId) : navigate('/login'))}
    >
      <i className={liked ? 'bi bi-heart-fill' : 'bi bi-heart'} /> {likes}
    </button>
  )
}
