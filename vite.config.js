import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Páginas: início, parceiros, formulários de participação e política de privacidade (LGPD).
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        privacidade: resolve(import.meta.dirname, 'privacidade.html'),
        parceiros: resolve(import.meta.dirname, 'parceiros/index.html'),
        galeria: resolve(import.meta.dirname, 'galeria/index.html'),
        doador: resolve(import.meta.dirname, 'participe/doador/index.html'),
        anunciante: resolve(import.meta.dirname, 'participe/anunciante/index.html'),
        feirinha: resolve(import.meta.dirname, 'participe/feirinha/index.html'),
        parceiro: resolve(import.meta.dirname, 'participe/parceiro/index.html'),
      },
    },
  },
})
