<template>
  <header :class="{ scrolled }">
    <div class="container nav">
      <NuxtLink class="brand" to="/" @click="closeMenu"><strong>TN.</strong><small>Home Renovations</small></NuxtLink>
      <nav class="navlinks" aria-label="Primary">
        <NuxtLink to="/" @click="closeMenu">Home</NuxtLink>
        <NuxtLink to="/services" @click="closeMenu">Services</NuxtLink>
        <NuxtLink to="/projects" @click="closeMenu">Projects</NuxtLink>
        <a href="/#about" @click="closeMenu">About</a>
        <NuxtLink to="/refund-policy" @click="closeMenu">Refund policy</NuxtLink>
        <NuxtLink class="nav-cta" to="/quote" @click="closeMenu"><span>Get a quote</span></NuxtLink>
      </nav>
      <button
        class="menu-btn"
        type="button"
        :aria-expanded="menuOpen"
        @click="toggleMenu"
      >
        {{ menuOpen ? 'CLOSE' : 'MENU' }}
      </button>
    </div>
  </header>
  <div class="mobile-panel" :class="{ open: menuOpen }">
    <NuxtLink to="/" @click="closeMenu">Home</NuxtLink>
    <NuxtLink to="/services" @click="closeMenu">Services</NuxtLink>
    <NuxtLink to="/projects" @click="closeMenu">Projects</NuxtLink>
    <a href="/#about" @click="closeMenu">About</a>
    <NuxtLink to="/refund-policy" @click="closeMenu">Refund policy</NuxtLink>
    <NuxtLink to="/quote" @click="closeMenu">Get a quote</NuxtLink>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)
const isHome = computed(() => route.path === '/')

function onScroll() {
  if (!import.meta.client) return
  scrolled.value = !isHome.value || window.scrollY > 40 || menuOpen.value
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (import.meta.client) onScroll()
}

function closeMenu() {
  menuOpen.value = false
  if (import.meta.client) onScroll()
}

watch(menuOpen, (open) => {
  if (!import.meta.client) return
  document.body.classList.toggle('menu-open', open)
})

watch(isHome, () => onScroll())

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.body.classList.remove('menu-open')
})
</script>
