---
name: error-handling
description: Robust error handling strategy for Di Fatima E-commerce including custom error classes, React error boundaries, API error standardization, and specific retry/circuit-breaker logic for external APIs like Correios and Stripe.
---

# Error Handling Skill: Di Fatima E-commerce

This skill provides guidelines and patterns for handling errors across the application. 

## When to use each Error Type (Custom Error Classes)
- **ValidationError**: Use when user input is invalid (e.g., in Server Actions after Zod parsing fails).
- **PaymentError**: Use for any Stripe-related issues (card declined, network error, insufficient funds).
- **ShippingError**: Use when the Correios API fails to return shipping quotes or fails validation.
- **NotFoundError**: Use when a product, order, or user is not found in the database.

## Error Boundary
Client components should be wrapped in React Error Boundaries to prevent the entire tree from crashing. 
- Use functional fallback components with clear, friendly messages in Portuguese (e.g., "Ops! Tivemos um problema inesperado.").
- See `examples/ErrorBoundary.tsx` for implementation.

## API Error Response Standardization
All API routes and Server Actions should return errors in a standardized JSON format:
```typescript
{
  success: false,
  error: {
    code: 'VALIDATION_ERROR' | 'PAYMENT_FAILED' | 'SHIPPING_WENT_WRONG' | 'INTERNAL_ERROR',
    message: string, // User-friendly in PT-BR
    details?: any // Optional: Zod issues, Stripe decline codes, etc.
  }
}
```

## Retry & Circuit Breaker Pattern (Correios)
The Correios API is known to be unstable.
- **Retry Logic**: Implement exponential backoff for transient network errors (e.g., 502, 503, 504). Retry up to 3 times (1s, 2s, 4s).
- **Circuit Breaker**: If the Correios API is completely down (repeated timeouts), the circuit breaker should "open" and we should fallback to a flat-rate shipping or notify the user that shipping calculation is currently unavailable.

## Stripe Error Handling
Always map Stripe error codes to our `PaymentError` class.
- Provide clear instructions to the user: "Seu cartão foi recusado pela emissora. Por favor, tente outro cartão ou pague via PIX."
- Log the Stripe error ID and code securely on the server, but never expose raw Stripe error structures directly to the client.

## Logging Strategy
- **Log**: Full stack traces, user IDs, request payloads (excluding PII and card data), and API response times. Use tools like Sentry or Datadog.
- **Show User**: Generalized, polite error messages in PT-BR. Never show stack traces or technical details (like "SQL syntax error" or "Stripe invalid token").

## Friendly Error Messages (PT-BR)
- Default: "Ops! Tivemos um problema inesperado. Nossa equipe já foi notificada."
- Network: "Parece que você está sem internet. Verifique sua conexão e tente novamente."
- Payment Declined: "O pagamento não foi aprovado pelo seu banco. Que tal tentar outro cartão ou PIX?"
- Shipping Unvailable: "No momento não conseguimos calcular o frete para o seu CEP. Tente novamente em alguns minutos."
