import { User } from "../../domain/entity/User";
import { IUserRepository } from "../../domain/repository/IUserRepository";

export class FindUserByIdUseCase {
    constructor(private repository: IUserRepository) {}

    async execute(id: string): Promise<User> {
        const user = await this.repository.findById(id);
        if (!user) throw new Error("User not found");
        return user;
    }
}
