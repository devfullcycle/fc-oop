export class User {
    constructor(
        public name: string,
        public age: number,
    ) {}
    
    getReportsEmployees(): void {
        console.log(`${this.name} getReportsEmployees`);
    }
}

export class Manager extends User {}
export class Employee extends User {
    getReportsEmployees(): void {
        console.log(`${this.name} is an employee and getReportsEmployees`);
    }
}

export class Admin extends User {
    getReportsAdmins(): void {
        console.log('getReportsAdmins');
    }
}

const manager = new Manager('John', 30);
manager.getReportsEmployees();
// manager.getReportsAdmins(); // Error: Property 'getReportsAdmins' does not exist on type 'Manager'

const admin = new Admin('Jane', 25);
admin.getReportsEmployees();
admin.getReportsAdmins();

const employee = new Employee('Doe', 28);
employee.getReportsEmployees();