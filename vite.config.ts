import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'
import { copyFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'

// Endereços por canal: a mesma página inicial em /insta e /whats, para o painel de visitas mostrar cada um separado.
const canais: Plugin = {
  name: 'canais',
  apply: 'build',
  closeBundle() {
    for (const canal of ['insta', 'whats']) copyFileSync('dist/index.html', `dist/${canal}.html`)
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), canais],
  build: { rolldownOptions: { input: ['index.html', 'privacidade.html', '404.html'] } },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
