export class BaseError extends Error {
    public statusCode: number;
    public code: string;

    constructor(message: string, statusCode: number, code: string) {
        super(message);
        this.name = this.constructor.name;
        this.statusCode = statusCode;
        this.code = code;
        Error.captureStackTrace(this, this.constructor);
    }
}

export class ValidationError extends BaseError {
    public details: any;

    constructor(message: string, details?: any) {
        super(message, 400, 'VALIDATION_ERROR');
        this.details = details;
    }
}

export class PaymentError extends BaseError {
    constructor(message: string = "Ocorreu um erro ao processar seu pagamento. Tente novamente.") {
        super(message, 402, 'PAYMENT_FAILED');
    }
}

export class ShippingError extends BaseError {
    constructor(message: string = "Erro ao calcular o frete.") {
        super(message, 502, 'SHIPPING_ERROR');
    }
}

export class NotFoundError extends BaseError {
    constructor(message: string = "Recurso não encontrado.") {
        super(message, 404, 'NOT_FOUND');
    }
}
