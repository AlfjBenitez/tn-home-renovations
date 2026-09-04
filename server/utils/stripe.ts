import Stripe from 'stripe'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PENCE = 100
const MAX_PENCE = 25_000_000

function isConfiguredSecret(key: string | undefined) {
  const value = String(key || '').trim()
  return Boolean(value) && !/replace_me/i.test(value)
}

export function stripeClient() {
  const { stripeSecretKey } = useRuntimeConfig()
  if (!isConfiguredSecret(stripeSecretKey)) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Payments are not configured yet. Add a Stripe secret key and try again.'
    })
  }
  return new Stripe(stripeSecretKey)
}

function isBacsUnavailable(err: unknown) {
  const stripeErr = err as Stripe.errors.StripeError
  return /bacs|payment_method_type/i.test(`${stripeErr?.code} ${stripeErr?.message || ''}`)
}

export async function createQuoteCheckout(input: {
  amount: number
  name: string
  email: string
  reference: string
  origin: string
  customerId: string
}) {
  const stripe = stripeClient()
  const metadata = {
    quote_reference: input.reference,
    payer_name: input.name,
    payer_email: input.email
  }

  const create = (methods: Stripe.Checkout.SessionCreateParams.PaymentMethodType[]) =>
    stripe.checkout.sessions.create({
      mode: 'payment',
      locale: 'en-GB',
      customer: input.customerId,
      customer_update: { name: 'auto' },
      payment_method_types: methods,
      payment_method_options: methods.includes('bacs_debit')
        ? { bacs_debit: { mandate_options: { reference_prefix: 'TNHR' } } }
        : undefined,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'gbp',
            unit_amount: input.amount,
            product_data: {
              name: 'TN Home Renovations — agreed amount',
              description: `Quote ${input.reference}`
            }
          }
        }
      ],
      metadata,
      client_reference_id: input.reference,
      payment_intent_data: {
        description: `TN quotation ${input.reference}`,
        metadata
      },
      success_url: `${input.origin}/quote/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${input.origin}/quote?paid=cancelled`
    })

  try {
    return await create(['card', 'bacs_debit'])
  } catch (err) {
    if (!isBacsUnavailable(err)) throw err
    return await create(['card'])
  }
}

export function badRequest(statusMessage: string) {
  return createError({ statusCode: 400, statusMessage })
}

export function clip(value: unknown, max: number) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max)
}

export function parseGbpToPence(input: unknown) {
  const raw = clip(input, 24)
  if (!raw) throw badRequest('Enter a payment amount in pounds.')

  const cleaned = raw.replace(/£/g, '').replace(/,/g, '')
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) {
    throw badRequest('Enter a valid amount, for example 2500 or 2,500.00.')
  }

  const pence = Math.round(Number(cleaned) * 100)
  if (!Number.isFinite(pence) || pence < MIN_PENCE) {
    throw badRequest('The minimum payment is £1.00.')
  }
  if (pence > MAX_PENCE) {
    throw badRequest('This amount is too large to pay online. Please contact us.')
  }
  return pence
}

export function parsePayer(body: { name?: unknown; email?: unknown; reference?: unknown }) {
  const name = clip(body.name, 80)
  const email = clip(body.email, 120).toLowerCase()
  const reference = clip(body.reference, 40)

  if (name.length < 2) throw badRequest('Enter the name on the quotation.')
  if (!EMAIL.test(email)) throw badRequest('Enter a valid email address.')
  if (reference.length < 3) throw badRequest('Enter the quote reference, for example TN-2026-014.')

  return { name, email, reference }
}

export function siteOrigin(event: Parameters<typeof getRequestURL>[0]) {
  const configured = clip(useRuntimeConfig().public.siteUrl, 200).replace(/\/$/, '')
  return configured || getRequestURL(event).origin
}

export function asPaymentIntent(
  value: Stripe.Checkout.Session['payment_intent']
): Stripe.PaymentIntent | null {
  if (!value || typeof value === 'string' || value.object !== 'payment_intent') return null
  return value
}

export function paymentMethodType(intent: Stripe.PaymentIntent | null) {
  const method = intent?.payment_method
  if (method && typeof method !== 'string' && 'type' in method) return method.type
  return null
}
