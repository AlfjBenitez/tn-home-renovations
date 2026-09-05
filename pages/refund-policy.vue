<template>
  <main class="legal">
    <article class="container legal-inner">
      <div class="eyebrow">Legal</div>
      <h1 class="serif">Refund policy</h1>
      <p class="legal-lede">
        This page covers agreed amounts paid to TN Home Renovations through Stripe Checkout — card or Bacs Direct Debit — after a written quotation is accepted.
      </p>
      <p class="legal-meta">Last updated 5 September 2026</p>

      <h2>What this policy covers</h2>
      <p>
        Online payments on this site are for an amount already agreed on a quotation, not a general shop checkout. The quotation, schedule and any staged payments take precedence if they say something more specific.
      </p>
      <p>
        Card payments are taken immediately. Bacs Direct Debit is collected from a UK bank account and typically lands in 3–6 working days. We treat the quotation as secured once Stripe confirms the collection.
      </p>

      <h2>When we refund</h2>
      <p>We will refund an online payment, in full or in part, where:</p>
      <ul>
        <li>we cancel the work before commencement, or we cannot proceed as quoted</li>
        <li>you cancel in writing before we have started on site or ordered materials, and the quotation allows it</li>
        <li>you paid more than the agreed amount, or paid twice by mistake</li>
        <li>Stripe or your bank confirms an error on the payment itself</li>
      </ul>
      <p>
        If only part of the scope is cancelled, we refund the unused portion after deducting costs already incurred — including materials, joinery, specialist items and time spent planning the work.
      </p>

      <h2>When we do not refund</h2>
      <p>Deposits and staged payments are not returned where:</p>
      <ul>
        <li>work has started on site</li>
        <li>materials, fittings or bespoke items have been ordered or made to the agreed specification</li>
        <li>the quotation states that a payment is non-refundable once accepted</li>
        <li>delay or extra cost is caused by access, instructions or changes you asked for after the quotation was accepted</li>
      </ul>
      <p>
        Bespoke renovation work is made to your property and specification. That means the usual cooling-off rules for off-the-shelf goods often do not apply once we have started preparing or ordering for the job. Your statutory rights are not affected.
      </p>

      <h2>Card refunds</h2>
      <p>
        Approved card refunds go back to the same card through Stripe. Banks usually show the money within 5–10 working days. We cannot send a card payment to a different card or as cash.
      </p>

      <h2>Bacs Direct Debit</h2>
      <p>
        If a Bacs payment is still pending, ask us to cancel collection before your bank processes it. Once the payment has been collected, an approved refund is returned to the same UK account, which can take several working days.
      </p>
      <p>
        You are protected by the Direct Debit Guarantee. If an error is made in the payment of your Direct Debit, by us or by your bank, you are entitled to a full and immediate refund from your bank or building society. If you receive a refund you are not entitled to, you must pay it back when we or your bank asks you to. You can cancel a Direct Debit at any time by contacting your bank or building society.
      </p>

      <h2>How to request a refund</h2>
      <p>
        Email
        <a href="mailto:customer@tnhomerenovations.co.uk">customer@tnhomerenovations.co.uk</a>
        with your name, quote reference, the amount, the date, and why you are asking. We aim to reply within 5 working days. Approved refunds are processed through Stripe; we do not take card details over email.
      </p>

      <p>
        <NuxtLink class="link" to="/quote">Back to quote <span>→</span></NuxtLink>
      </p>
    </article>
  </main>
</template>

<script setup lang="ts">
useHead({
  title: 'Refund policy — TN Home Renovations',
  meta: [
    {
      name: 'description',
      content:
        'Refund policy for agreed quotation payments to TN Home Renovations, including card and Bacs Direct Debit.'
    }
  ]
})
</script>
