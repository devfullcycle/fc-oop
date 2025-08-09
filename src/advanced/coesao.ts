class Product {
    constructor(
        public id: string,
        public name: string,
        public price: number,
        public description: string,
    ) {}
}

type SaleItem = {
    product: Product;
    quantity: number;
};

class Client {
    constructor(
        public id: string,
        public name: string,
        public email: string,
        public document: string
    ) {}
}

class Address {
    constructor(
        public number: number,
        public complement: string,
        public city: string,
        public state: string
    ) {}
}

class Sale {
    public id: string;
    constructor(
        public client: Client,
        public address: Address,
        public payment: Payment,
        public products: SaleItem[],
    ) {
        this.id = this.generateId();
    }

    private generateId(): string {
        return Math.random().toString(36).substring(2, 15);
    }
}

abstract class Payment {
    constructor(
        public amount: number,
        public date: Date
    ) {}
}

class PaymentPix extends Payment {}
class PaymentCreditCard extends Payment {}
class PaymentBankSlip extends Payment {}
class PaymentBillet extends Payment {}
class PaymentCash extends Payment {}

const sale = new Sale(
    new Client("1", "John Doe", "john@example.com", "123456789"),
    new Address(123, "Apt 4B", "New York", "NY"),
    new PaymentPix(100, new Date()),
    [
        { product: new Product("1", "Product 1", 50, "Description 1"), quantity: 2 },
        { product: new Product("2", "Product 2", 30, "Description 2"), quantity: 1 },
    ]
);

export {}