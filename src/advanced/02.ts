class CpfValueObject {
    constructor(private value: string) {
        this.validate();
    }

    private validate() {
        const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
        if (!cpfRegex.test(this.value)) {
            throw new Error("Invalid CPF format");
        }
    }

    public getValue(): string {
        return this.value;
    }
}

enum UserStatus {
    Active = "active",
    Inactive = "inactive",
    Suspended = "suspended"
}

class User {
    constructor(
        public id: string,
        public name: string,
        public email: string,
        public cpf: CpfValueObject,
        public password: string,
        public status: UserStatus = UserStatus.Active,
    ) {}
}

const user = new User(
    "1",
    "John Doe",
    "john@example.com",
    new CpfValueObject("123.456.789-00"),
    "password123",
    UserStatus.Suspended
);

export {}