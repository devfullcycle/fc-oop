class User {
    public static count = 0;
    constructor(public name: string) {}

    static incrementCount() {
        this.count++;
    }
}

// const user = new User("John");
console.log(User.count);
User.incrementCount();
User.incrementCount();
User.incrementCount();
console.log(User.count);

export {}