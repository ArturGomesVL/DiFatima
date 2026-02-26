---
name: forms-validation
description: React Hook Form & Zod validation strategy, including schemas for Brazilian data (CPF, CEP, Phone), file uploads, async validation, and UI patterns.
---

# Forms validation Skill: Di Fatima E-commerce

This skill provides the standard approach for building and validating forms.

## General Approach
We use **React Hook Form** combined with **Zod** for schema validation. This ensures type safety from the client form all the way to the Server Action.

## Zod Schemas
Always define schemas in a separate file (e.g., `schemas.ts` or closely co-located with the feature) and export the inferred types.
- **Email**: `.email("E-mail inválido")`
- **Phone (BR)**: Use regex for `(XX) XXXXX-XXXX`
- **CEP**: Use regex for `XXXXX-XXX`
- **CPF**: Use custom regex or utility function for `XXX.XXX.XXX-XX`
- **Product Price / Dimensions**: Enforce minimums (e.g., price >= 1.00 BRL, weight >= 1g).

See `resources/schemas.ts` for reference implementations.

## React Hook Form Setup Pattern
- Use the `useForm` hook with the `zodResolver`.
- Provide `defaultValues` to avoid uncontrolled-to-controlled warnings.
- Destructure `register`, `handleSubmit`, `formState: { errors, isSubmitting }`.

## Async Validation (ViaCEP)
For CEPs, implement a `useValidateCEP` custom hook or handle it in the `onChange`/`onBlur` event of the CEP field.
1. When exactly 8 digits are entered (ignoring `-`), fetch data from `https://viacep.com.br/ws/${cep}/json/`.
2. Automatically fill the Street (Logradouro), Neighborhood (Bairro), City, and State fields using `setValue('field', value)`.

## Server Actions Integration
Forms should post to Next.js Server Actions.
1. The Server Action must re-validate the input using the **same Zod schema** (`schema.safeParse(data)`).
2. If successful, proceed with DB rules.
3. If failure, return normalized error objects as defined in the `error-handling` skill.

## File Upload Validation
For products or user avatars, validate on the client before uploading:
- Max size: 5MB
- Allowed types: `image/jpeg`, `image/png`, `image/webp`
- Show local image preview using `URL.createObjectURL(file)`.

## UI / Accessibility (ARIA)
- Display validation errors strictly below the relevant input field in red (`text-rose-600`).
- Mark inputs with `aria-invalid={!!errors.fieldName}`.
- Provide `aria-describedby` pointing to the error message element ID.
- Show clear loading states (`isSubmitting`) by disabling the submit button and showing a spinner.
