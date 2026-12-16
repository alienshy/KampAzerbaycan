import { useEffect } from 'react'

export default function VideoModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal" role="dialog" aria-modal="true" onClick={onClose}>
      <button className="modal-close" aria-label="Bağla" onClick={onClose}>
        <i className="bi bi-x-lg" />
      </button>
      <iframe
        src="https://www.youtube.com/embed/JHJXhgvL2mg"
        title="Kamp videosu"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
