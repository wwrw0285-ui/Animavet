import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Страница определяется по адресу: / — главная, /usenie-koshek/ — посадочная и т.д.
const slug = window.location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '')
const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App slug={slug === 'index' ? '' : slug} />
  </StrictMode>
)

// В собранном сайте HTML уже отрисован заранее — «оживляем» его; в dev-режиме рендерим с нуля
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
