import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'

/** Usado só no build (scripts/prerender.mjs) para gravar o texto da página no HTML. */
export const render = () => renderToString(
  <StrictMode>
    <App />
  </StrictMode>,
)
