<template>
  <main>
    <section class="svc-hero">
      <div class="container svc-hero-grid">
        <div class="svc-hero-copy reveal visible">
          <div class="eyebrow">Our projects</div>
          <h1 class="serif">Real homes.<br />Beautifully transformed.</h1>
          <p>
            A selection of kitchens, bathrooms and complete renovations across London — each managed from first conversation to final finish.
          </p>
        </div>
        <div class="svc-hero-media reveal visible">
          <CoverImage
            src="https://images.unsplash.com/photo-1783125127024-3f3eda015db4"
            alt="Bright modern kitchen renovation"
            sizes="(min-width: 901px) 50vw, 100vw"
            :width="1400"
            :height="900"
            priority
          />
        </div>
      </div>
    </section>

    <section class="proj-body">
      <div class="container">
        <div class="proj-filters" role="tablist" aria-label="Filter projects">
          <button
            v-for="filter in projectFilters"
            :key="filter"
            class="proj-filter"
            type="button"
            :class="{ active: activeFilter === filter }"
            :aria-pressed="activeFilter === filter"
            @click="activeFilter = filter"
          >
            {{ filter }}
          </button>
        </div>

        <article v-if="showFeatured" class="proj-featured">
          <div class="proj-featured-media">
            <CoverImage
              :src="featuredProject.image"
              :alt="featuredProject.alt"
              sizes="(min-width: 901px) 55vw, 100vw"
              :width="1400"
              :height="900"
            />
          </div>
          <div class="proj-featured-copy">
            <div class="eyebrow">Featured project</div>
            <h2 class="serif">{{ featuredProject.title }}</h2>
            <p class="proj-kicker">{{ featuredProject.kicker }}</p>
            <p>{{ featuredProject.copy }}</p>
            <dl class="proj-meta">
              <div>
                <dt>Project type</dt>
                <dd>{{ featuredProject.type }}</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>{{ featuredProject.timeline }}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{{ featuredProject.location }}</dd>
              </div>
            </dl>
            <a class="primary ink-btn" href="#before-after">View project <span>→</span></a>
          </div>
        </article>

        <div v-if="visibleProjects.length" class="proj-grid">
          <article v-for="item in visibleProjects" :key="item.title" class="proj-card">
            <div class="proj-card-media">
              <CoverImage
                :src="item.image"
                :alt="item.alt"
                sizes="(min-width: 901px) 32vw, 100vw"
                :width="900"
                :height="600"
              />
            </div>
            <h3 class="serif">{{ item.title }} <span>→</span></h3>
            <p>{{ item.copy }}</p>
            <div class="proj-card-meta">{{ item.meta }}</div>
          </article>
        </div>
        <p v-else-if="!showFeatured" class="proj-empty">No projects in this category yet.</p>
      </div>
    </section>

    <section id="before-after" class="proj-ba">
      <div class="container proj-ba-grid reveal">
        <div class="proj-ba-copy">
          <div class="eyebrow">Selected work</div>
          <h2 class="serif">Before &amp; after</h2>
          <p>{{ currentPair.copy }}</p>
          <div class="proj-ba-nav">
            <button type="button" aria-label="Previous project" @click="prevPair">←</button>
            <button type="button" aria-label="Next project" @click="nextPair">→</button>
          </div>
        </div>
        <div class="proj-ba-frames">
          <figure>
            <CoverImage
              :src="currentPair.before"
              :alt="currentPair.beforeAlt"
              sizes="(min-width: 901px) 28vw, 50vw"
              :width="800"
              :height="560"
            />
            <figcaption>Before</figcaption>
          </figure>
          <figure>
            <CoverImage
              :src="currentPair.after"
              :alt="currentPair.afterAlt"
              sizes="(min-width: 901px) 28vw, 50vw"
              :width="800"
              :height="560"
            />
            <figcaption>After</figcaption>
          </figure>
        </div>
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
          <h2 class="serif">Inspired to transform your home?</h2>
          <p>Tell us what you’re planning — a useful enquiry takes only a few minutes.</p>
        </div>
        <NuxtLink class="ghost-btn" to="/quote">Get your free quote <span>→</span></NuxtLink>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { beforeAfter, featuredProject, projectFilters, projects } from '~/data/site'

useHead({
  title: 'Projects — TN Home Renovations',
  meta: [
    {
      name: 'description',
      content: 'Selected kitchens, bathrooms and complete home renovations across London by TN Home Renovations.'
    }
  ]
})

const activeFilter = ref<(typeof projectFilters)[number]>('All Projects')
const pairIndex = ref(0)

const showFeatured = computed(
  () => activeFilter.value === 'All Projects' || activeFilter.value === featuredProject.category
)

const visibleProjects = computed(() => {
  if (activeFilter.value === 'All Projects') return projects
  return projects.filter((item) => item.category === activeFilter.value)
})

const currentPair = computed(() => beforeAfter[pairIndex.value] ?? beforeAfter[0])

function prevPair() {
  pairIndex.value = (pairIndex.value - 1 + beforeAfter.length) % beforeAfter.length
}

function nextPair() {
  pairIndex.value = (pairIndex.value + 1) % beforeAfter.length
}
</script>
