abstract class Payment {
    abstract tax: number;
    constructor(
        public amount: number,
        public date: Date,
        public description: string
    ) {}

    abstract calcIof(): number;

    processPayment(): void {
        const newAmount = this.amount + this.amount * this.tax;
        console.log(`Payment of ${this.amount} -> ${newAmount} (tax: ${this.tax}) on ${this.date.toDateString()}: ${this.description}`);
    }
}
class PaymentPix extends Payment {
    tax = 0.01;
    calcIof(): number {
        return this.amount * this.tax;
    }
}
class PaymentCreditCard extends Payment {
    tax = 0.10;
    calcIof(): number {
        return this.amount * this.tax;
    }
}
class PaymentDebitCard extends Payment {
    tax = 0.08;

    calcIof(): number {
        return this.amount * this.tax;
    }
}
class PaymentPayPal extends Payment {
    tax = 0.05;

    calcIof(): number {
        return this.amount * this.tax;
    }
}

const pixPayment = new PaymentPix(100, new Date(), "Payment via Pix");
pixPayment.processPayment();

const paypalPayment = new PaymentPayPal(100, new Date(), "Payment via PayPal");
paypalPayment.processPayment();

// const payment = new Payment(200, new Date(), "---");

export {}