import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // O site mora numa subpasta no GitHub Pages (janejuli3t.github.io/TarshockBestiario/),
  // e não na raiz do domínio. Sem isto o build pede /assets/... , que lá não existe,
  // e a página abre em branco. Se o repositório for renomeado, mude esta linha junto.
  base: '/TarshockBestiario/',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
})
