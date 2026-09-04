<template>
  <main id="top">
    <section class="hero">
      <div class="hero-media">
        <CoverImage
          src="https://images.unsplash.com/photo-1771888703723-01d85da1dae1"
          alt="Refined contemporary living room"
          sizes="100vw"
          :width="1680"
          :height="1120"
          priority
        />
      </div>
      <div class="container">
        <div class="hero-copy reveal visible">
          <div class="hero-kicker eyebrow">Residential renovation · London</div>
          <h1 class="serif">Homes,<br />reimagined.</h1>
          <p>Thoughtful kitchens, bathrooms and complete home renovations, managed from first conversation to final finish.</p>
          <div class="hero-actions">
            <NuxtLink class="primary" to="/quote">Start your project <span>→</span></NuxtLink>
            <NuxtLink class="link" to="/projects">View our work <span>→</span></NuxtLink>
          </div>
        </div>
        <div class="hero-bottom">London & surrounding areas</div>
      </div>
    </section>

    <section class="trust">
      <div class="container trust-grid">
        <div class="trust-item"><strong>Full renovations</strong>One accountable team</div>
        <div class="trust-item"><strong>Clear quotations</strong>Scope before work begins</div>
        <div class="trust-item"><strong>Managed projects</strong>From planning to handover</div>
        <div class="trust-item"><strong>Secure payments</strong>Deposits handled safely</div>
      </div>
    </section>

    <section class="section" id="about">
      <div class="container">
        <div class="about-grid reveal">
          <div class="eyebrow">01 / About TN</div>
          <h2 class="statement serif">Good renovation isn't simply about how a room looks when it's finished. It's about how carefully everything was handled before you got there.</h2>
        </div>
        <div class="about-foot reveal">
          <div class="about-detail">
            <CoverImage
              src="https://images.unsplash.com/photo-1778172884832-78a5de5ec3d2"
              alt="Architectural hallway detail"
              sizes="(min-width: 901px) 42vw, 100vw"
              :width="1200"
              :height="800"
            />
          </div>
          <div class="about-copy">
            <p>TN Home Renovations brings planning, trades and finishing together under one accountable team. Every project is approached with clarity, care and a respect for the home we're working in.</p>
            <a class="link" href="#process">See how we work <span>→</span></a>
          </div>
        </div>
      </div>
    </section>

    <section class="section services" id="services">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <div class="eyebrow">02 / What we do</div>
            <h2 class="serif">Spaces made<br />for living.</h2>
          </div>
          <NuxtLink class="link" to="/services">Explore all services <span>→</span></NuxtLink>
        </div>
        <article v-for="s in services" :key="s.num" class="service-row reveal">
          <div class="service-num">{{ s.num }}</div>
          <div>
            <div class="service-title serif">{{ s.title }}</div>
            <div class="service-copy">{{ s.copy }}</div>
          </div>
          <div class="service-img">
            <CoverImage :src="s.image" :alt="s.alt" sizes="(min-width: 901px) 36vw, 100vw" :width="1100" :height="700" />
          </div>
        </article>
      </div>
    </section>

    <section class="section feature" id="projects">
      <div class="container">
        <div class="feature-head reveal">
          <div>
            <div class="eyebrow">03 / Featured project</div>
            <h2 class="serif">Richmond<br />House.</h2>
          </div>
          <div class="eyebrow">Completed / 2026</div>
        </div>
        <div class="feature-media reveal">
          <CoverImage
            src="https://images.unsplash.com/photo-1783125127024-3f3eda015db4"
            alt="Spacious modern kitchen renovation"
            sizes="100vw"
            :width="1600"
            :height="900"
          />
        </div>
        <div class="feature-meta reveal">
          <div class="feature-desc">A complete ground-floor renovation combining a new kitchen, flooring, lighting and bespoke storage into one calm, coherent interior.</div>
          <div><small>Project</small><strong>Kitchen + living</strong></div>
          <div><small>Timeline</small><strong>5 weeks</strong></div>
          <div><small>Type</small><strong>Residential</strong></div>
        </div>
      </div>
    </section>

    <section class="section" id="process">
      <div class="container process-grid">
        <div class="process-intro reveal">
          <div class="eyebrow">04 / Our process</div>
          <h2 class="serif">A clearer way<br />to renovate.</h2>
          <p>Renovation feels better when the next step is visible. Our process is built to replace uncertainty with a clear path from first enquiry to final handover.</p>
        </div>
        <div class="steps">
          <div v-for="step in steps" :key="step.num" class="step reveal">
            <div class="num">{{ step.num }}</div>
            <h3 class="serif">{{ step.title }}</h3>
            <p>{{ step.copy }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section gallery">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <div class="eyebrow">05 / Selected work</div>
            <h2 class="serif">Details tell<br />the story.</h2>
          </div>
          <NuxtLink class="link" to="/projects">See all projects <span>→</span></NuxtLink>
        </div>
        <div class="gallery-grid">
          <div v-for="item in gallery" :key="item.title" class="gallery-card reveal">
            <CoverImage :src="item.image" :alt="item.alt" sizes="(min-width: 901px) 55vw, 100vw" :width="1400" :height="900" />
            <div class="gallery-label">
              <strong>{{ item.title }}</strong>
              <span>{{ item.meta }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <div class="eyebrow">06 / Why TN</div>
            <h2 class="serif">Built on a few<br />simple principles.</h2>
          </div>
        </div>
        <div class="principles-grid">
          <div v-for="p in principles" :key="p.num" class="principle reveal">
            <div class="num">{{ p.num }}</div>
            <div>
              <h3 class="serif">{{ p.title }}</h3>
              <p>{{ p.copy }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section testimonial">
      <div class="container testimonial-grid">
        <div class="reveal">
          <div class="eyebrow">Client story</div>
          <blockquote class="quote serif">“The finish was exceptional, but what impressed us most was how calmly and professionally the whole project was managed.”</blockquote>
          <div class="quote-meta">Sarah & Tom · Full home renovation · Richmond</div>
        </div>
        <div class="testimonial-img reveal">
          <CoverImage
            src="https://images.unsplash.com/photo-1778172884832-78a5de5ec3d2"
            alt="Finished renovation interior"
            sizes="(min-width: 901px) 38vw, 100vw"
            :width="1000"
            :height="800"
          />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="eyebrow proof-kicker reveal">Proof, not promises</div>
        <div class="proof-grid reveal">
          <div class="metric"><b>15+</b><span>Years experience*</span></div>
          <div class="metric"><b>120+</b><span>Projects completed*</span></div>
          <div class="metric"><b>4.9</b><span>Average rating*</span></div>
          <div class="metric"><b>90%</b><span>Work from referrals*</span></div>
        </div>
        <p class="proof-note">* Placeholder proof points — replace with TN's verified real figures before launch.</p>
      </div>
    </section>

    <section class="section rule">
      <div class="container area-grid reveal">
        <div>
          <div class="eyebrow">07 / Where we work</div>
          <h2 class="serif">Local work.<br />Properly done.</h2>
        </div>
        <div>
          <p class="area-copy">Based in London, serving residential renovation projects across selected surrounding areas.</p>
          <div class="places">
            <div v-for="place in places" :key="place" class="place">{{ place }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="faq">
      <div class="container faq-grid">
        <div class="faq-head reveal">
          <div class="eyebrow">08 / Frequently asked</div>
          <h2 class="serif">Before we<br />begin.</h2>
        </div>
        <div class="faq-list reveal">
          <div
            v-for="(item, i) in faqs"
            :key="item.q"
            class="faq-item"
            :class="{ open: openFaq === i }"
          >
            <button class="faq-q" type="button" @click="openFaq = openFaq === i ? null : i">
              {{ item.q }}<span class="faq-plus">＋</span>
            </button>
            <div class="faq-a">
              <p>{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="final-cta" id="quote">
      <div class="reveal">
        <div class="eyebrow">Start a project</div>
        <h2 class="serif">Have a home in mind?</h2>
        <p>Tell us what you're planning, where the property is and what you'd like to change. A useful enquiry takes only a few minutes.</p>
        <NuxtLink class="primary" to="/quote">Start your project <span>→</span></NuxtLink>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { services, steps, gallery, principles, places, faqs } from '~/data/site'

const openFaq = ref<number | null>(null)
</script>
