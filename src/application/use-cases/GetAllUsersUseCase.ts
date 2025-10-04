import { User } from "../../domain/entity/User";
import { IUserRepository } from "../../domain/repository/IUserRepository";

export class GetAllUsersUseCase {
    constructor(private repository: IUserRepository) {}

    async execute(): Promise<User[]> {
        return await this.repository.findAll();
    }
}