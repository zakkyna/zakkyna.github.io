import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages usually serves from root or specific dir. 
  // If serving from subdirectory, we might need base: '/repo-name/' 
  // ex: base: '/zakkyna.github.io/' but since it is a user site (zakkyna.github.io), it maps to root.
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
