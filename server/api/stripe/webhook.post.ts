export default defineEventHandler(async (event) => {
  const { stripeWebhookSecret } = useRuntimeConfig()
  if (!stripeWebhookSecret) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Stripe webhook secret is not configured.'
    })
  }

  const signature = getHeader(event, 'stripe-signature')
  const payload = await readRawBody(event)
  if (!signature || !payload) {
    throw createError({ statusCode: 400, statusMessage: 'Missing Stripe signature.' })
  }

  let stripeEvent
  try {
    stripeEvent = stripeClient().webhooks.constructEvent(payload, signature, stripeWebhookSecret)
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid Stripe signature.' })
  }

  switch (stripeEvent.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded':
    case 'checkout.session.async_payment_failed':
    case 'payment_intent.processing':
    case 'payment_intent.succeeded':
    case 'payment_intent.payment_failed':
      console.info(`[stripe] ${stripeEvent.type}`)
      break
    default:
      break
  }

  return { received: true }
})
