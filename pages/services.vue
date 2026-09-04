<template>
  <main>
    <section class="svc-hero">
      <div class="container svc-hero-grid">
        <div class="svc-hero-copy reveal visible">
          <div class="eyebrow">Services</div>
          <h1 class="serif">Crafted spaces.<br />Considered in every detail.</h1>
          <p>
            From kitchens and bathrooms to whole-home renovations, every project is managed as one considered piece of work — planned, sequenced and finished under a single accountable team.
          </p>
        </div>
        <div class="svc-hero-media reveal visible">
          <CoverImage
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d"
            alt="Bright modern kitchen with a marble island and black bar stools"
            sizes="(min-width: 901px) 50vw, 100vw"
            :width="1400"
            :height="900"
            priority
          />
        </div>
      </div>
    </section>

    <section class="svc-list">
      <article
        v-for="item in serviceDetails"
        :key="item.num"
        class="svc-block reveal"
        :class="{ flip: item.flip }"
      >
        <div class="svc-block-media">
          <CoverImage
            :src="item.image"
            :alt="item.alt"
            sizes="(min-width: 901px) 50vw, 100vw"
            :width="1200"
            :height="800"
          />
        </div>
        <div class="svc-block-copy">
          <div class="svc-num">{{ item.num }}</div>
          <h2 class="serif">{{ item.title }}</h2>
          <p>{{ item.copy }}</p>
          <ul class="svc-checks">
            <li v-for="feature in item.items" :key="feature">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" stroke-width="1.1" />
                <path d="M6.2 10.2l2.4 2.5 5.2-5.4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>{{ feature }}</span>
            </li>
          </ul>
          <NuxtLink class="link" to="/projects">View gallery <span>→</span></NuxtLink>
        </div>
      </article>
    </section>

    <section class="svc-extras-wrap">
      <div class="container svc-extras">
        <article v-for="extra in extraServices" :key="extra.title" class="svc-extra reveal">
          <div class="svc-extra-icon" aria-hidden="true">
            <svg v-if="extra.icon === 'floor'" viewBox="0 0 40 40" fill="none">
              <rect x="5" y="8" width="30" height="24" stroke="currentColor" stroke-width="1.2" />
              <path d="M5 16h30M5 24h30M15 8v24M25 8v24" stroke="currentColor" stroke-width="1.2" />
            </svg>
            <svg v-else-if="extra.icon === 'paint'" viewBox="0 0 40 40" fill="none">
              <rect x="18" y="6" width="12" height="8" rx="1" stroke="currentColor" stroke-width="1.2" />
              <path d="M24 14v6H10v6h20v-6h-6" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
              <path d="M16 26v8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
            </svg>
            <svg v-else-if="extra.icon === 'repair'" viewBox="0 0 40 40" fill="none">
              <path d="M14 12a7 7 0 0 1 9.9 9.9L15 31a3 3 0 0 1-4.2-4.2l8.9-8.9" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
              <path d="M22 14l6-6 4 4-6 6" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
            </svg>
            <svg v-else viewBox="0 0 40 40" fill="none">
              <path d="M8 20l12-10 12 10v12H8V20z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
              <path d="M16 32v-8h8v8" stroke="currentColor" stroke-width="1.2" />
            </svg>
          </div>
          <h3 class="serif">{{ extra.title }}</h3>
          <p>{{ extra.copy }}</p>
          <NuxtLink class="link" to="/quote">Learn more <span>→</span></NuxtLink>
        </article>
      </div>
    </section>

    <section class="svc-quote">
      <div class="svc-quote-media">
        <CoverImage
          src="https://images.unsplash.com/photo-1600489000022-c2086d79f9d4"
          alt=""
          sizes="100vw"
          :width="1600"
          :height="700"
        />
      </div>
      <div class="container svc-quote-inner reveal">
        <div>
          <h2 class="serif">Ready to start your project?</h2>
          <p>Let’s create something exceptional together.</p>
        </div>
        <NuxtLink class="ghost-btn" to="/quote">Get your free quote <span>→</span></NuxtLink>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { extraServices, serviceDetails } from '~/data/site'

useHead({
  title: 'Services — TN Home Renovations',
  meta: [
    {
      name: 'description',
      content: 'Kitchen, bathroom, whole-home renovations and extensions, managed from first conversation to final finish.'
    }
  ]
})
</script>
