export default defineEventHandler(async (event) => {
  const id = clip(getQuery(event).id, 80)
  if (!id.startsWith('cs_')) throw badRequest('Missing payment session.')

  try {
    const session = await stripeClient().checkout.sessions.retrieve(id, {
      expand: ['payment_intent.payment_method']
    })
    const intent = asPaymentIntent(session.payment_intent)

    return {
      amount: session.amount_total,
      currency: session.currency,
      paymentStatus: session.payment_status,
      intentStatus: intent?.status ?? null,
      method: paymentMethodType(intent),
      email: session.customer_details?.email || session.customer_email,
      reference: session.metadata?.quote_reference || session.client_reference_id
    }
  } catch (err) {
    if (err && typeof err === 'object' && 'statusMessage' in err) throw err
    throw createError({ statusCode: 404, statusMessage: 'Payment session not found.' })
  }
})
