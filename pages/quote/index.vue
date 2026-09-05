<template>
  <main>
    <section class="svc-hero">
      <div class="container svc-hero-grid">
        <div class="svc-hero-copy reveal visible">
          <div class="eyebrow">Get a quote</div>
          <h1 class="serif">Let’s bring your vision to life.</h1>
          <p>
            Tell us about the home, the work you want done and when you’d like to start. We’ll come back with a clear next step — often a site visit, then a written quotation.
          </p>
          <ul class="q-points">
            <li v-for="point in quoteHeroPoints" :key="point.title">
              <strong>{{ point.title }}</strong>
              <span>{{ point.copy }}</span>
            </li>
          </ul>
        </div>
        <div class="svc-hero-media reveal visible">
          <CoverImage
            src="https://images.unsplash.com/photo-1771239048293-72abf673adb2"
            alt="Contemporary bathroom renovation"
            sizes="(min-width: 901px) 50vw, 100vw"
            :width="1400"
            :height="900"
            priority
          />
        </div>
      </div>
    </section>

    <div class="q-stepper">
      <div class="container q-stepper-row">
        <button
          v-for="(item, i) in quoteSteps"
          :key="item.num"
          class="q-step"
          type="button"
          :class="{ active: step === i + 1, done: step > i + 1 }"
          :disabled="submitted || i + 1 > step"
          @click="step = i + 1"
        >
          <span>{{ item.num }}</span>
          {{ item.title }}
        </button>
      </div>
    </div>

    <section id="quote-form" class="q-body">
      <div class="container q-layout">
        <form class="q-form" novalidate @submit.prevent="onSubmit">
          <div v-if="submitted" class="q-success">
            <div class="eyebrow">Enquiry sent</div>
            <h2 class="serif">We’ve got your project details.</h2>
            <p>Your email client should open with a summary ready to send to hello@tnhomerenovations.co.uk. If it didn’t, copy the details below and email us directly.</p>
            <pre>{{ summaryText }}</pre>
            <a class="primary ink-btn" href="mailto:hello@tnhomerenovations.co.uk">Email us <span>→</span></a>
          </div>

          <template v-else>
            <div v-show="step === 1">
              <div class="eyebrow">Step 1</div>
              <h2 class="serif">Tell us about your project</h2>

              <fieldset>
                <legend>What type of work are you planning?</legend>
                <div class="q-types">
                  <button
                    v-for="type in quoteWorkTypes"
                    :key="type.id"
                    class="q-type"
                    type="button"
                    :class="{ active: form.workType === type.label }"
                    @click="form.workType = type.label"
                  >
                    {{ type.label }}
                  </button>
                </div>
              </fieldset>

              <fieldset>
                <legend>What are your renovation goals?</legend>
                <div class="q-checks">
                  <label v-for="goal in quoteGoals" :key="goal">
                    <input v-model="form.goals" type="checkbox" :value="goal" />
                    {{ goal }}
                  </label>
                </div>
              </fieldset>

              <fieldset>
                <legend>When would you like to start?</legend>
                <div class="q-pills">
                  <button
                    v-for="start in quoteStarts"
                    :key="start"
                    class="proj-filter"
                    type="button"
                    :class="{ active: form.start === start }"
                    @click="form.start = start"
                  >
                    {{ start }}
                  </button>
                </div>
              </fieldset>

              <label class="q-field">
                Project summary
                <textarea v-model="form.summary" rows="4" placeholder="What would you like to change, and anything we should know about the property?" />
              </label>

              <div class="q-field">
                <span>Upload photos or plans (optional)</span>
                <label
                  class="q-drop"
                  :class="{ over: dragOver }"
                  @dragover.prevent="dragOver = true"
                  @dragleave="dragOver = false"
                  @drop.prevent="onDrop"
                >
                  <input type="file" accept="image/*" multiple @change="onFiles" />
                  Drop images here, or click to browse — up to 5 photos.
                </label>
                <div v-if="previews.length" class="q-thumbs">
                  <figure v-for="(file, i) in previews" :key="file.url">
                    <img :src="file.url" :alt="file.name" />
                    <button type="button" aria-label="Remove photo" @click="removeFile(i)">×</button>
                  </figure>
                </div>
              </div>
            </div>

            <div v-show="step === 2">
              <div class="eyebrow">Step 2</div>
              <h2 class="serif">Scope &amp; budget</h2>

              <fieldset>
                <legend>Property type</legend>
                <div class="q-pills">
                  <button
                    v-for="item in quoteProperties"
                    :key="item"
                    class="proj-filter"
                    type="button"
                    :class="{ active: form.property === item }"
                    @click="form.property = item"
                  >
                    {{ item }}
                  </button>
                </div>
              </fieldset>

              <div class="q-row">
                <label class="q-field">
                  Postcode
                  <input v-model="form.postcode" type="text" autocomplete="postal-code" placeholder="SW14…" />
                </label>
                <label class="q-field">
                  Approximate rooms involved
                  <input v-model="form.rooms" type="text" placeholder="e.g. kitchen + utility" />
                </label>
              </div>

              <fieldset>
                <legend>Indicative budget</legend>
                <div class="q-pills">
                  <button
                    v-for="item in quoteBudgets"
                    :key="item"
                    class="proj-filter"
                    type="button"
                    :class="{ active: form.budget === item }"
                    @click="form.budget = item"
                  >
                    {{ item }}
                  </button>
                </div>
              </fieldset>

              <label class="q-field">
                Access or constraints
                <textarea v-model="form.access" rows="3" placeholder="Parking, listed building, occupied home, preferred working hours…" />
              </label>
            </div>

            <div v-show="step === 3">
              <div class="eyebrow">Step 3</div>
              <h2 class="serif">Your details</h2>
              <div class="q-row">
                <label class="q-field">
                  Full name
                  <input v-model="form.name" type="text" name="enquiry-name" autocomplete="name" :required="step === 3" />
                </label>
                <label class="q-field">
                  Email
                  <input v-model="form.email" type="email" name="enquiry-email" autocomplete="email" :required="step === 3" />
                </label>
              </div>
              <div class="q-row">
                <label class="q-field">
                  Phone
                  <input v-model="form.phone" type="tel" autocomplete="tel" />
                </label>
                <label class="q-field">
                  Preferred contact
                  <select v-model="form.contact">
                    <option>Email</option>
                    <option>Phone</option>
                    <option>Either</option>
                  </select>
                </label>
              </div>
              <label class="q-field">
                Anything else we should know?
                <textarea v-model="form.notes" rows="3" />
              </label>
            </div>

            <div v-show="step === 4">
              <div class="eyebrow">Step 4</div>
              <h2 class="serif">Review &amp; submit</h2>
              <dl class="q-review">
                <div><dt>Work</dt><dd>{{ form.workType || '—' }}</dd></div>
                <div><dt>Goals</dt><dd>{{ form.goals.length ? form.goals.join(', ') : '—' }}</dd></div>
                <div><dt>Start</dt><dd>{{ form.start || '—' }}</dd></div>
                <div><dt>Property</dt><dd>{{ form.property || '—' }} · {{ form.postcode || 'Postcode TBC' }}</dd></div>
                <div><dt>Budget</dt><dd>{{ form.budget || '—' }}</dd></div>
                <div><dt>Contact</dt><dd>{{ form.name || '—' }} · {{ form.email || '—' }}</dd></div>
              </dl>
              <p class="q-hint">Submitting opens an email to TN with this summary. Attach any photos in that email if you uploaded them here.</p>
            </div>

            <p v-if="error" class="q-error">{{ error }}</p>

            <div class="q-actions">
              <button v-if="step > 1" class="q-back" type="button" @click="step -= 1">Back</button>
              <button v-if="step < 4" class="primary ink-btn" type="button" @click="next">Save &amp; continue <span>→</span></button>
              <button v-else class="primary ink-btn" type="submit">Submit enquiry <span>→</span></button>
            </div>
          </template>
        </form>

        <aside class="q-side">
          <div class="q-card">
            <h3 class="serif">How it works</h3>
            <ol>
              <li v-for="item in steps" :key="item.num">
                <strong>{{ item.title }}</strong>
                {{ item.copy }}
              </li>
            </ol>
          </div>

          <div class="q-card q-pay">
            <h3 class="serif">Pay an agreed amount</h3>
            <p>After a quotation is accepted, this opens Stripe Checkout. Card details never touch this site.</p>
            <ul class="q-pay-ways">
              <li><strong>Card</strong> Paid straight away</li>
              <li><strong>Bacs Direct Debit</strong> UK bank account · 3–6 working days</li>
            </ul>
            <p v-if="payCancelled" class="q-pay-note">Payment was cancelled. You can request a new link when you are ready.</p>
            <p v-if="!paymentsReady" class="q-error">
              Payments are not configured yet. Put your Stripe test secret key in <code>.env</code> as
              <code>NUXT_STRIPE_SECRET_KEY</code> and restart the site.
            </p>
            <form class="q-pay-form" @submit.prevent="requestPayLink">
              <label class="q-field">
                Amount (GBP)
                <input v-model="pay.amount" type="text" name="pay-amount" inputmode="decimal" placeholder="£2,500" required />
              </label>
              <label class="q-field">
                Quote reference
                <input v-model="pay.reference" type="text" name="pay-reference" placeholder="TN-2026-…" required />
              </label>
              <label class="q-field">
                Name
                <input v-model="pay.name" type="text" name="pay-name" autocomplete="name" required />
              </label>
              <label class="q-field">
                Email
                <input v-model="pay.email" type="email" name="pay-email" autocomplete="email" placeholder="you@example.com" required />
              </label>
              <button class="primary ink-btn" type="submit" :disabled="payBusy || !paymentsReady">
                {{ payBusy ? 'Opening Stripe…' : 'Request payment link' }} <span v-if="!payBusy">→</span>
              </button>
            </form>
            <p v-if="payError" class="q-error">{{ payError }}</p>
            <p v-else-if="payNote" class="q-hint">{{ payNote }}</p>
            <p class="q-hint">Card and Bacs payments follow our <NuxtLink to="/refund-policy">refund policy</NuxtLink>.</p>
          </div>

          <blockquote class="q-card q-quote">
            <p>“The finish was exceptional, but what impressed us most was how calmly the project was managed.”</p>
            <cite>Sarah &amp; Tom · Richmond</cite>
          </blockquote>
        </aside>
      </div>
    </section>

    <section class="q-trust">
      <div class="container q-trust-grid">
        <div v-for="item in quoteTrust" :key="item.title">
          <strong>{{ item.title }}</strong>
          <span>{{ item.copy }}</span>
        </div>
      </div>
    </section>

    <section class="svc-quote">
      <div class="svc-quote-media">
        <CoverImage
          src="https://images.unsplash.com/photo-1749704647447-ab63fc360769"
          alt=""
          sizes="100vw"
          :width="1600"
          :height="700"
        />
      </div>
      <div class="container svc-quote-inner">
        <div>
          <h2 class="serif">Ready to start your renovation?</h2>
          <p>A useful enquiry takes only a few minutes.</p>
        </div>
        <a class="ghost-btn" href="#quote-form">Start your project <span>→</span></a>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import {
  quoteBudgets,
  quoteGoals,
  quoteHeroPoints,
  quoteProperties,
  quoteStarts,
  quoteSteps,
  quoteTrust,
  quoteWorkTypes,
  steps
} from '~/data/site'

useHead({
  title: 'Get a quote — TN Home Renovations',
  meta: [
    {
      name: 'description',
      content: 'Request a quotation for a kitchen, bathroom or complete home renovation with TN Home Renovations.'
    }
  ]
})

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const route = useRoute()
const runtimeConfig = useRuntimeConfig()
const paymentsReady = computed(() => Boolean(runtimeConfig.public.paymentsReady))
const step = ref(1)
const error = ref('')
const submitted = ref(false)
const dragOver = ref(false)
const payNote = ref('')
const payError = ref('')
const payBusy = ref(false)
const payCancelled = computed(() => route.query.paid === 'cancelled')

const form = reactive({
  workType: '',
  goals: [] as string[],
  start: '',
  summary: '',
  property: '',
  postcode: '',
  rooms: '',
  budget: '',
  access: '',
  name: '',
  email: '',
  phone: '',
  contact: 'Email',
  notes: ''
})

const pay = reactive({
  amount: '',
  reference: '',
  name: '',
  email: ''
})

const previews = ref<{ name: string; url: string }[]>([])

const summaryText = computed(() =>
  [
    `Work: ${form.workType || '—'}`,
    `Goals: ${form.goals.length ? form.goals.join(', ') : '—'}`,
    `Start: ${form.start || '—'}`,
    `Summary: ${form.summary || '—'}`,
    `Property: ${form.property || '—'}`,
    `Postcode: ${form.postcode || '—'}`,
    `Rooms: ${form.rooms || '—'}`,
    `Budget: ${form.budget || '—'}`,
    `Access: ${form.access || '—'}`,
    `Name: ${form.name || '—'}`,
    `Email: ${form.email || '—'}`,
    `Phone: ${form.phone || '—'}`,
    `Contact: ${form.contact}`,
    `Notes: ${form.notes || '—'}`,
    `Photos selected: ${previews.value.map((f) => f.name).join(', ') || 'none'}`
  ].join('\n')
)

function next() {
  error.value = ''
  if (step.value === 1 && !form.workType) {
    error.value = 'Please choose a type of work to continue.'
    return
  }
  if (step.value === 2 && !form.postcode.trim()) {
    error.value = 'Please add a postcode so we can confirm the service area.'
    return
  }
  if (step.value === 3 && (!form.name.trim() || !EMAIL.test(form.email.trim()))) {
    error.value = 'Please add your name and a valid email address.'
    return
  }
  step.value += 1
}

function onDrop(event: DragEvent) {
  dragOver.value = false
  addFiles(event.dataTransfer?.files ?? null)
}

function onFiles(event: Event) {
  const input = event.target as HTMLInputElement
  addFiles(input.files)
  input.value = ''
}

function addFiles(list: FileList | null) {
  if (!list) return
  for (const file of Array.from(list)) {
    if (!file.type.startsWith('image/')) continue
    if (previews.value.length >= 5) break
    previews.value.push({ name: file.name, url: URL.createObjectURL(file) })
  }
}

function removeFile(index: number) {
  const [removed] = previews.value.splice(index, 1)
  if (removed) URL.revokeObjectURL(removed.url)
}

function onSubmit() {
  error.value = ''
  if (!form.workType || !form.postcode.trim() || !form.name.trim() || !EMAIL.test(form.email.trim())) {
    error.value = 'Please complete the required project and contact details.'
    return
  }
  const mailto = `mailto:hello@tnhomerenovations.co.uk?subject=${encodeURIComponent(`Project enquiry — ${form.workType}`)}&body=${encodeURIComponent(summaryText.value)}`
  submitted.value = true
  if (import.meta.client) window.location.href = mailto
}

function payMessage(err: unknown) {
  if (err && typeof err === 'object' && 'data' in err) {
    const data = (err as { data?: { statusMessage?: string; message?: string } }).data
    if (data?.statusMessage) return data.statusMessage
    if (data?.message) return data.message
  }
  return 'Could not create a payment link. Please try again.'
}

async function requestPayLink() {
  payError.value = ''
  payNote.value = ''
  if (!pay.name.trim() && form.name) pay.name = form.name
  if (!pay.email.trim() && form.email) pay.email = form.email

  if (!pay.amount.trim() || !pay.reference.trim() || !pay.name.trim()) {
    payError.value = 'Add amount, quote reference, name and email to open Stripe Checkout.'
    return
  }
  if (!EMAIL.test(pay.email.trim())) {
    payError.value = 'Enter a valid email address, for example you@example.com.'
    return
  }
  if (!paymentsReady.value) {
    payError.value = 'Payments are not configured yet. Add NUXT_STRIPE_SECRET_KEY to .env and restart.'
    return
  }

  payBusy.value = true
  try {
    const { url } = await $fetch<{ url: string }>('/api/stripe/checkout', {
      method: 'POST',
      body: {
        amount: pay.amount,
        reference: pay.reference,
        name: pay.name,
        email: pay.email
      }
    })
    payNote.value = 'Opening Stripe Checkout…'
    window.location.href = url
  } catch (err) {
    payError.value = payMessage(err)
    payBusy.value = false
  }
}

onBeforeUnmount(() => {
  for (const file of previews.value) URL.revokeObjectURL(file.url)
})
</script>
