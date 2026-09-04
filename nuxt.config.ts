const stripeSecretKey = (process.env.NUXT_STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY || '').trim()
const stripeWebhookSecret = (
  process.env.NUXT_STRIPE_WEBHOOK_SECRET ||
  process.env.STRIPE_WEBHOOK_SECRET ||
  ''
).trim()

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    stripeSecretKey,
    stripeWebhookSecret,
    public: {
      siteUrl: (process.env.NUXT_PUBLIC_SITE_URL || '').trim(),
      paymentsReady: Boolean(stripeSecretKey) && !/replace_me/i.test(stripeSecretKey)
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'TN Home Renovations',
      meta: [
        {
          name: 'description',
          content:
            'TN Home Renovations — thoughtful residential renovations from first conversation to final finish.'
        },
        { name: 'theme-color', content: '#f2efe8' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://images.unsplash.com' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap'
        }
      ]
    }
  }
})
