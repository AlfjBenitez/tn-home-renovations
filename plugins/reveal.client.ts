export default defineNuxtPlugin((nuxtApp) => {
  let io: IntersectionObserver | null = null

  function observe() {
    if (typeof window === 'undefined') return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
        el.classList.add('visible')
      })
      return
    }

    if (!io) {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible')
              io?.unobserve(entry.target)
            }
          }
        },
        { threshold: 0.12 }
      )
    }

    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
      io?.observe(el)
    })
  }

  nuxtApp.hook('app:mounted', observe)
  nuxtApp.hook('page:finish', observe)
})
