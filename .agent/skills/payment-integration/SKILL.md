---
name: payment-integration
description: Stripe setup for Brazil (BRL currency), including Payment Intent creation (Credit Card + PIX), Webhook processing, status mapping, error handling, and security guidelines.
---

# Payment Integration Skill: Di Fatima E-commerce

This skill provides guidelines for integrating with Stripe for our online store. Our target audience is in Brazil, so all transactions are in `BRL`.

## Payment Flow (Checkout)
1. User enters delivery details and selects payment method (Credit Card or PIX).
2. The client calls a Next.js Server Action to create a `PaymentIntent` on Stripe.
3. The Server Action creates the order in our database as `PENDING`, creates the Stripe Payment Intent with the `order_id` in the metadata, and returns the `client_secret`.
4. The client uses Stripe Elements to mount the card form or display the PIX QR Code.
5. User confirms payment. If successful, user is redirected to `/sucesso`.
6. Our Stripe Webhook listens in the background to update the order status.

## Stripe Initialization
Always initialize the Stripe instance on the server side using the secret key:
```typescript
import Stripe from 'stripe';
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16', // Always use the pinned API version
});
```

## PIX Integration
Stripe supports PIX. When creating the PaymentIntent:
```json
{
  "payment_method_types": ["card", "pix"],
  "currency": "brl",
  "amount": 15000 // In cents (R$ 150,00)
}
```
**Important**: PIX payments usually require webhooks to know when the customer actually paid the QR Code.

## Webhooks
Webhooks are essential for security and reliability, especially for PIX.
- Listen to `payment_intent.succeeded` -> Update order to `PAID`.
- Listen to `payment_intent.payment_failed` -> Update order to `FAILED`.
- Listen to `charge.succeeded` -> Additional check if needed.
See `examples/stripe-webhook.ts` for implementation.

## Order Status Updates
- **PENDING**: Created, waiting for user to pay (card/pix).
- **PAID**: Stripe confirmed receipt of funds.
- **FAILED**: Card declined, PIX expired (24h), or network failure.

## Error Handling
Map Stripe errors (`error.type` and `error.code`) to user-friendly messages as defined in our `error-handling` skill. 
Common scenarios:
- `card_declined`
- `insufficient_funds`
- expired card (`expired_card`)

## Security
- **NEVER** log card data (PAN, CVC) on our servers or client console.
- Webhook endpoints **MUST** verify the `Stripe-Signature` header.
- Use `process.env.STRIPE_WEBHOOK_SECRET` for signature verification.
- See `resources/security-checklist.md`.

## Test Mode vs Production
- **Test Mode**: `sk_test_...` and `pk_test_...`.
- **Prod Mode**: `sk_live_...` and `pk_live_...`.
Use Stripe's documented test cards for functional testing.
