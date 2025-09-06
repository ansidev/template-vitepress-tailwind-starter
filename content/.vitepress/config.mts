import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "VitePress TailwindCSS Starter Template",
  description: "An opinionated VitePress starter template",
  vite: {
    plugins: [tailwindcss()],
  },
})
