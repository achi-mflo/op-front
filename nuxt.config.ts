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
  nitro: {
    preset: 'cloudflare_module',
    cloudflare: {
      deployConfig: true,
      nodeCompat: true,
    },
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
      // apiBase: 'http://127.0.0.1:8000/api/v1',
      apiBase: 'https://api.orderpang.com/api/v1',
    },
  },
  css: ['~/assets/fonts.css', '~/assets/main.css'],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ['@lucide/vue', '@internationalized/date'],
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'th' },
      bodyAttrs: { class: 'dark:bg-gray-900' },
      title: 'OrderPang',
      link: [{ rel: 'icon', type: 'image/webp', href: '/images/logo/orderpang-icon.webp' }],
    },
  },
})
