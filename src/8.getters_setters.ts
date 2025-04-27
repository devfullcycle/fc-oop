class User {
  constructor(
    private id: number,
    private _name: string,
    private _email: string,
    private _password: string,
    private _createdAt: Date,
    private _updatedAt: Date
  ) {}

  get name(): string {
    return this._name;
  }

  set name(newName: string) {
    if (newName.length < 3) {
      throw new Error("Name must be at least 3 characters long");
    }
    this._name = newName;
  }
}

const user = new User(
  1,
  "John Doe",
  "john@example.com",
  "password123",
  new Date(),
  new Date()
);
console.log(user.name);
user.name = "Jane Doe - updated";
// user.name = "JD";
console.log(user.name);

export {}