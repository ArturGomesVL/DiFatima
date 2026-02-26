import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkoutSchema, type CheckoutFormData } from '../resources/schemas';

export function CheckoutForm() {
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<CheckoutFormData>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: { name: '', email: '', phone: '', cep: '' }
    });

    const onSubmit = async (data: CheckoutFormData) => {
        // Call server action here
        console.log('Valid data:', data);
        await new Promise((resolve) => setTimeout(resolve, 1000));
    };

    const handleCepBlur = async (e: React.FocusEvent<HTMLInputElement>) => {
        const cep = e.target.value.replace(/\D/g, '');
        if (cep.length === 8) {
            try {
                const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
                const data = await response.json();
                if (!data.erro) {
                    // setValue('street', data.logradouro);
                    // setValue('city', data.localidade);
                    // setValue('state', data.uf);
                }
            } catch (error) {
                console.error('Failed to fetch CEP:', error);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md mx-auto">
            <div>
                <label htmlFor="name" className="block text-sm font-medium">Nome Completo</label>
                <input
                    id="name"
                    {...register('name')}
                    aria-invalid={!!errors.name}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
                {errors.name && <p className="text-rose-600 text-sm mt-1">{errors.name.message}</p>}
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-medium">E-mail</label>
                <input
                    id="email"
                    type="email"
                    {...register('email')}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
                {errors.email && <p className="text-rose-600 text-sm mt-1">{errors.email.message}</p>}
            </div>

            <div>
                <label htmlFor="cep" className="block text-sm font-medium">CEP</label>
                <input
                    id="cep"
                    {...register('cep')}
                    onBlur={handleCepBlur}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                />
                {errors.cep && <p className="text-rose-600 text-sm mt-1">{errors.cep.message}</p>}
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-black text-white p-2 rounded-md disabled:bg-gray-400"
            >
                {isSubmitting ? 'Processando...' : 'Finalizar Compra'}
            </button>
        </form>
    );
}
