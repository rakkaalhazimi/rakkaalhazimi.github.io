import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/ui', '@nuxt/image', '@nuxt/content', '@vueuse/nuxt/module'],

  css: ['~/assets/css/main.css'],

  icon: {
    clientBundle: {
      icons: [
        'lucide:x',
        'lucide:arrow-left',
        'lucide:arrow-right',
      ],
    },
  },

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  components: [
    '~/components',
    { path: '~/features', pattern: '**/*.vue', pathPrefix: false },
  ],

  imports: {
    dirs: [
      '~/composables',
      '~/features/*/composables'
    ]
  }
})
