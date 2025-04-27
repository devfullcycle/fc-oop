export class User {
    private name: string;
    private age: number; // public, private, protected

    constructor(nameC: string, ageC: number) {
        if (ageC <= 0 || ageC > 120) {
            throw new Error("Invalid age");
        }
        this.name = nameC;
        this.age = ageC;
        console.log(`User ${this.name} created with age ${this.age}`);
    }

    changeAge(newAge: number): void {
        if (newAge <= 0 || newAge > 120) {
            throw new Error("Invalid age");
        }
        this.age = newAge;
    }
}

const user1 = new User("Carlos", 33);
console.log(user1);
user1.changeAge(34);
console.log(user1);

// new User("Carlos", 0); // Error: Invalid age