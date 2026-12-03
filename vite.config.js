import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { renderHead } from './src/seo/head.js'
import { findRoute } from './src/seo/routes.js'

// Writes the home page SEO head into index.html (dev + build). The build script then
// creates one HTML document per route with that route's own head.
const seoHead = () => ({
  name: 'nexa-seo-head',
  transformIndexHtml: (html) => html.replace('<!--seo-->', renderHead(findRoute('/'))),
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoHead()],
  build: {
    manifest: true,
    rollupOptions: { input: { main: 'index.html', cave: 'cave/index.html' } },
  },
})
