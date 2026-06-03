import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps every asset URL relative, so the build works whether it's served
// from a user site (slkadlag.github.io) or a project site (slkadlag.github.io/Portfolio/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
