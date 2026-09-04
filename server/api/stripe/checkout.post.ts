import Stripe from 'stripe'

export default defineEventHandler(async (event) => {
  const body = await readBody<{
    amount?: unknown
    name?: unknown
    email?: unknown
    reference?: unknown
  }>(event)

  const amount = parseGbpToPence(body?.amount)
  const { name, email, reference } = parsePayer(body ?? {})
  const origin = siteOrigin(event)
  const stripe = stripeClient()

  try {
    const existing = await stripe.customers.list({ email, limit: 1 })
    const customer = existing.data[0]
      ? await stripe.customers.update(existing.data[0].id, { name, email })
      : await stripe.customers.create({ name, email })

    const session = await createQuoteCheckout({
      amount,
      name,
      email,
      reference,
      origin,
      customerId: customer.id
    })

    if (!session.url) {
      throw createError({
        statusCode: 502,
        statusMessage: 'Stripe did not return a payment page. Please try again.'
      })
    }

    return { url: session.url }
  } catch (err) {
    if (err && typeof err === 'object' && 'statusMessage' in err) throw err

    const stripeErr = err as Stripe.errors.StripeError
    const hint = stripeErr?.message || ''
    const bacsIssue = /bacs|payment_method_type/i.test(`${stripeErr?.code} ${hint}`)

    console.error('[stripe] checkout failed', stripeErr?.type, stripeErr?.code)

    throw createError({
      statusCode: 502,
      statusMessage: bacsIssue
        ? 'Card and Bacs Direct Debit need to be enabled on this Stripe account.'
        : 'Stripe could not create this payment. Check the details and try again.'
    })
  }
})
