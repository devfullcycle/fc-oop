interface ProcessPaymentInterface {
    readonly taxRate: number; // tax rate for the payment
    startPayment(amount: number): Promise<string>; // id of the payment
    confirmPayment(id: string): Promise<boolean>; // true if payment is confirmed
    cancelPayment(id: string): Promise<boolean>; // true if payment is cancelled
    getPaymentStatus(id: string): Promise<string>; // status of the payment
}

class PixPayment implements ProcessPaymentInterface {
    readonly taxRate = 1;
    async startPayment(amount: number): Promise<string> {
        return Promise.resolve("1234567890");
    }
    confirmPayment(id: string): Promise<boolean> {
        return Promise.resolve(true);
    }
    cancelPayment(id: string): Promise<boolean> {
        return Promise.resolve(true);
    }
    getPaymentStatus(id: string): Promise<string> {
        return Promise.resolve("confirmed");
    }
}
class PagarMePayment implements ProcessPaymentInterface {
    readonly taxRate = 10;
    async startPayment(amount: number): Promise<string> {
        return Promise.resolve("1234567899");
    }
    confirmPayment(id: string): Promise<boolean> {
        return Promise.resolve(true);
    }
    cancelPayment(id: string): Promise<boolean> {
        return Promise.resolve(true);
    }
    getPaymentStatus(id: string): Promise<string> {
        return Promise.resolve("confirmed");
    }
}

class MercadoPagoPayment {
    taxRate = 10;
    async startPayment(amount: number): Promise<string> {
        return Promise.resolve("1234567899");
    }
    confirmPayment(id: string): Promise<boolean> {
        return Promise.resolve(true);
    }
    cancelPayment(id: string): Promise<boolean> {
        return Promise.resolve(true);
    }
}

// Só aceita no parametro payment alguma algum objeto de classe que implementou a interface ProcessPaymentInterface
const processPayment = async (payment: ProcessPaymentInterface) => {
    const idPayment = await payment.startPayment(100)
    console.log(`Payment started with id: ${idPayment}`);
    const status = await payment.getPaymentStatus(idPayment);
    console.log(`Payment status: ${status}`);
}
const pixPayment = new PixPayment();
const pagarMePayment = new PagarMePayment();
const mercadoPagoPayment = new MercadoPagoPayment();
processPayment(pixPayment);
processPayment(pagarMePayment);
// processPayment(mercadoPagoPayment);
export {}