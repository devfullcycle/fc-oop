class User {
  constructor(
    public name: string,
    public age: number,
    public email: string,
    public password: string,
  ) {}
}

class Manager extends User {
    constructor(
        name: string,
        age: number,
        email: string,
        password: string,
        public role: string = 'manager',
    ) {
        super(name, age, email, password); // constructor of User
    }
    
    getRole() {
        return this.role;
    }
}
class Admin extends User {}

const manager = new Manager('John Doe', 30, 'john@example.com', 'password123');
console.log(manager)
const super_manager = new Manager('John Doe', 30, 'john@example.com', 'password123', 'super_manager');
console.log(super_manager)