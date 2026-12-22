import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const raiz = document.getElementById('root')!
const pagina = (
  <StrictMode>
    <App />
  </StrictMode>
)

// No site publicado o texto já vem no HTML (scripts/prerender.mjs) e o React só o assume. Em `npm run dev` a página nasce vazia.
if (raiz.hasChildNodes()) hydrateRoot(raiz, pagina)
else createRoot(raiz).render(pagina)
