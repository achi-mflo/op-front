import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  components: false,
  imports: {
    dirs: [],
  },
  hooks: {
    'imports:dirs'(dirs) {
      for (let i = dirs.length - 1; i >= 0; i--) {
        if (dirs[i]?.replace(/\\/g, '/').endsWith('/utils')) {
          dirs.splice(i, 1)
        }
      }
    },
  },
  css: [
    'flatpickr/dist/flatpickr.css',
    'jsvectormap/dist/jsvectormap.css',
    '~/assets/main.css',
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      bodyAttrs: { class: 'dark:bg-gray-900' },
      title: 'TailAdmin - Tailwind CSS Admin Dashboard Template',
      link: [{ rel: 'icon', href: '/favicon.ico' }],
    },
  },
})
