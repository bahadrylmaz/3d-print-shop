import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { olcumuBaslat } from './olcum.js'

olcumuBaslat()

// Derlemede ön-render edilen sayfalarda (#root[data-prerendered]) sunucu HTML'i yerinde kalır ve React ona bağlanır:
// sayfa kodu inene kadar içerik görünür kalır, boş ekran yanıp sönmez. 404.html ve geliştirme sunucusunda kök boştur.
const kok = document.getElementById('root')
const agac = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (kok.hasAttribute('data-prerendered')) hydrateRoot(kok, agac)
else createRoot(kok).render(agac)
