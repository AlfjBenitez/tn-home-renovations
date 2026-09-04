<template>
  <main class="pay-done">
    <section class="container pay-done-inner">
      <p v-if="hasSession && pending" class="q-hint">Checking payment…</p>

      <template v-else-if="!hasSession || loadError || !session">
        <div class="eyebrow">Payment</div>
        <h1 class="serif">We could not confirm this payment.</h1>
        <p>Open the link from your email again, or return to the quote page and request a new one.</p>
        <NuxtLink class="primary ink-btn" to="/quote">Back to quote <span>→</span></NuxtLink>
      </template>

      <template v-else>
        <div class="eyebrow">{{ heading.kicker }}</div>
        <h1 class="serif">{{ heading.title }}</h1>
        <p>{{ heading.copy }}</p>
        <dl class="q-review">
          <div><dt>Amount</dt><dd>{{ money }}</dd></div>
          <div><dt>Reference</dt><dd>{{ session.reference || '—' }}</dd></div>
          <div><dt>Email</dt><dd>{{ session.email || '—' }}</dd></div>
          <div><dt>Method</dt><dd>{{ methodLabel }}</dd></div>
        </dl>
        <NuxtLink class="primary ink-btn" to="/quote">Back to quote <span>→</span></NuxtLink>
      </template>
    </section>
  </main>
</template>

<script setup lang="ts">
type CheckoutView = {
  amount: number | null
  currency: string | null
  paymentStatus: string | null
  intentStatus: string | null
  method: string | null
  email: string | null
  reference: string | null
}

useHead({
  title: 'Payment — TN Home Renovations'
})

const route = useRoute()
const sessionId = String(route.query.session_id || '')
const hasSession = sessionId.startsWith('cs_')

const { data: session, error: loadError, pending } = await useFetch<CheckoutView>('/api/stripe/session', {
  query: { id: sessionId },
  immediate: hasSession,
  watch: false
})

const paid = computed(
  () => session.value?.paymentStatus === 'paid' || session.value?.intentStatus === 'succeeded'
)
const processing = computed(
  () =>
    !paid.value &&
    (session.value?.method === 'bacs_debit' || session.value?.intentStatus === 'processing')
)

const heading = computed(() => {
  if (paid.value) {
    return {
      kicker: 'Payment received',
      title: 'Thank you. The agreed amount is paid.',
      copy: 'We will match this to your quotation and follow up if anything else is needed.'
    }
  }
  if (processing.value) {
    return {
      kicker: 'Bacs Direct Debit',
      title: 'Your bank mandate is set.',
      copy: 'Card payments show as paid immediately. Bacs typically lands in 3–6 working days — we treat the quotation as secured once Stripe confirms collection.'
    }
  }
  return {
    kicker: 'Payment',
    title: 'This payment is still settling.',
    copy: 'If you just left Stripe, give it a moment and refresh. Otherwise request a new payment link from the quote page.'
  }
})

const money = computed(() => {
  if (session.value?.amount == null) return '—'
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: (session.value.currency || 'gbp').toUpperCase()
  }).format(session.value.amount / 100)
})

const methodLabel = computed(() => {
  if (session.value?.method === 'bacs_debit') return 'Bacs Direct Debit'
  if (session.value?.method === 'card') return 'Card'
  if (processing.value) return 'Bacs Direct Debit (pending)'
  return 'Stripe Checkout'
})
</script>
