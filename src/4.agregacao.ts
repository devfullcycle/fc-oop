export class User {
  constructor(
    private name: string,
    private age: number,
    private address: Address[]
  ) {}

  showAddress(): void {
    this.address.forEach((address) => {
      console.log(`Street: ${address.street}, Number: ${address.number}`);
    });
  }
}

export class Address {
  constructor(
    public street: string,
    public number: number,
  ) {}
}

const user = new User('John Doe', 30, [
    new Address('Main St', 123),
    new Address('Second St', 456),
    new Address('Third St', 789),
]);
user.showAddress();