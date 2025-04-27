export class User {
  constructor(
    private name: string,
    private age: number,
    private address: Address
  ) {
    console.log(`User ${this.name} created with age ${this.age}`);
    console.log(`Address: ${this.address.streetAddress}, ${this.address.cityAddress}`);
  }
}

class Address {
  constructor(
    private street: string,
    private city: string,
    private number?: number,
  ) {
    console.log(`Address created: ${this.street}, ${this.number}, ${this.city}`);
  }

  get streetAddress(): string {
    return this.street;
  }

  get cityAddress(): string {
    return this.street;
  }
}

const address = new Address('Main St', 'New York', 123);
new User('John Doe', 30, address);