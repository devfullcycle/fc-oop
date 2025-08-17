class User {}

class CreateUserDTO {
    constructor(
        public name: string,
        public age: number,
        public email: string,
        public document: string,
        public role: string,
        public isActive: boolean,
        public createdAt: Date = new Date()
    ) {}
}

class UserService
{
    // createUser(
    //     name: string,
    //     age: number,
    //     email: string,
    //     document: string,
    //     role: string,
    //     isActive: boolean
    // ) {
    //     console.log("User created", {
    //         name, age, email, document, role, isActive
    //     })
    // }
    createUser(userDto: CreateUserDTO): void {
        console.log("User created", userDto)
    }
}

const userService = new UserService()
// userService.createUser(
//     "John Doe",
//     30,
//     "john.doe@example.com",
//     "123456789",
//     "admin",
//     true
// )
const userDto = new CreateUserDTO(
    "John Doe",
    30,
    "john.doe@example.com",
    "123456789",
    "admin",
    true
)
userService.createUser(userDto)

export {}