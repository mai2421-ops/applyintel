import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createServerClient } from '@/lib/supabase'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-04-10',
})

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
  } catch (err: unknown) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const db = createServerClient()

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      if (session.customer_email) {
        await db
          .from('profiles')
          .upsert({
            email: session.customer_email,
            stripe_customer_id: session.customer as string,
            subscription_status: 'active',
            plan: 'operator',
            updated_at: new Date().toISOString(),
          }, { onConflict: 'email' })
      }
      break
    }
    case 'customer.subscription.updated': {
      const sub = event.data.object as Stripe.Subscription
      const customer = await stripe.customers.retrieve(sub.customer as string) as Stripe.Customer
      if (customer.email) {
        await db
          .from('profiles')
          .upsert({
            email: customer.email,
            subscription_status: sub.status,
            updated_at: new Date().toISOString(),
          }, { onConflict: 'email' })
      }
      break
    }
    case 'customer.subscription.deleted': {
      const sub = event.data.object as Stripe.Subscription
      const customer = await stripe.customers.retrieve(sub.customer as string) as Stripe.Customer
      if (customer.email) {
        await db
          .from('profiles')
          .upsert({
            email: customer.email,
            subscription_status: 'canceled',
            updated_at: new Date().toISOString(),
          }, { onConflict: 'email' })
      }
      break
    }
  }

  return NextResponse.json({ received: true })
}
