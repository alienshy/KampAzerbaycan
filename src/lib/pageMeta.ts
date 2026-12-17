const SITE = 'https://kampazerbaycan.netlify.app'
const NAME = 'KampAzərbaycan'

const TITLES: Record<string, string> = {
  '/services': 'Kamp yerləri: Top 6',
  '/gallery': 'Qalereya',
  '/about': 'Haqqımızda və əlaqə',
  '/hobbies': 'Kamp hobbiləri',
  '/login': 'Giriş',
  '/register': 'Qeydiyyat',
  '/profile': 'Profil',
  '/admin': 'Admin panel',
}

export function setTitle(title?: string) {
  document.title = title ? `${title} · ${NAME}` : `${NAME} · AlienSh Company`
}

export function applyPageMeta(pathname: string) {
  setTitle(TITLES[pathname])
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = SITE + pathname
}
