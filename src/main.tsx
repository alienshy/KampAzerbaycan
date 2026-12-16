import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/nunito'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './styles.css'
import { AuthProvider } from './auth'
import App from './App'

if (location.pathname.startsWith('/admin')) {
  const manifest = document.createElement('link')
  manifest.rel = 'manifest'
  manifest.href = '/admin-manifest.json'
  document.head.append(manifest)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
