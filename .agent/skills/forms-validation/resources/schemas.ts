import { z } from 'zod';

const phoneRegex = /^\(\d{2}\) \d{5}-\d{4}$/;
const cepRegex = /^\d{5}-\d{3}$/;
const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

export const checkoutSchema = z.object({
    name: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
    email: z.string().email("E-mail inválido"),
    phone: z.string().regex(phoneRegex, "Telefone inválido. Use (XX) XXXXX-XXXX"),
    cep: z.string().regex(cepRegex, "CEP inválido. Use XXXXX-XXX"),
    cpf: z.string().regex(cpfRegex, "CPF inválido. Use XXX.XXX.XXX-XX").optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;

// Helpers for product forms
export const productSchema = z.object({
    name: z.string().min(5, "Nome muito curto"),
    price: z.number().min(1.00, "O preço mínimo é R$ 1,00"),
    weightInGrams: z.number().min(1, "O peso mínimo é 1g").max(30000, "O peso máximo é 30kg"),
    dimensionsRaw: z.object({
        length: z.number().min(15, "Comprimento mínimo 15cm"),
        width: z.number().min(10, "Largura mínima 10cm"),
        height: z.number().min(1, "Altura mínima 1cm"),
    })
});
