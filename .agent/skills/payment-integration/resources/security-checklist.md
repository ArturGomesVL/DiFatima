# Stripe Security & PCI Compliance Checklist

## Development & Deployment
- [ ] Uses only `STRIPE_SECRET_KEY` on the server-side (Node.js / Server Actions).
- [ ] Exposes only `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` to the client-side.
- [ ] No hardcoded API keys in the source code (use `.env`).

## Client-Side Integrations
- [ ] We use **Stripe Elements** (`@stripe/stripe-js` and `@stripe/react-stripe-js`) to securely collect payment information.
- [ ] We **never** build our own custom input generic fields for Credit Card Number, CVC, or Expiry.
- [ ] We **never** `console.log()` payment payload data containing card numbers.

## Webhooks
- [ ] We verify the webhook signature using `STRIPE_WEBHOOK_SECRET`.
- [ ] Webhook endpoint correctly handles replay attacks (via Stripe library default tolerance).
- [ ] Webhook logic is idempotent (handles identical duplicate events without double-crediting).

## Compliance
- [ ] Since we use Stripe Elements, we qualify for SAQ-A for PCI compliance.
- [ ] Site uses HTTPS in production (enforced by Vercel).
