export class User {
    name: string;
    age: number;

    constructor(nameC: string, ageC: number) {
        this.name = nameC;
        this.age = ageC;
        console.log(`User ${this.name} created with age ${this.age}`);
    }
}

const user1 = new User("Carlos", 33);
const user2 = new User("Outro", 22);
const user3 = new User("Mais", 44);
const user4 = new User("Outro2", 22);
const user5 = new User("Outro3", 22);
