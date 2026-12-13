import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' : le site fonctionne depuis n'importe quel dossier ou sous-domaine
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
