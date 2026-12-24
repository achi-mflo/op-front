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
  runtimeConfig: {
    public: {
      // Override with NUXT_PUBLIC_API_BASE
      apiBase: 'http://127.0.0.1:8000/api/v1',
    },
  },
  css: [
    '@fontsource/ibm-plex-sans-thai/400.css',
    '@fontsource/ibm-plex-sans-thai/500.css',
    '@fontsource/ibm-plex-sans-thai/600.css',
    'flatpickr/dist/flatpickr.css',
    'jsvectormap/dist/jsvectormap.css',
    '~/assets/main.css',
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'th' },
      bodyAttrs: { class: 'dark:bg-gray-900' },
      title: 'OrderPang',
      link: [{ rel: 'icon', type: 'image/png', href: '/images/logo/orderpang-icon.png' }],
    },
  },
})
