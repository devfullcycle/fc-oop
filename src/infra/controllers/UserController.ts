import { Request, Response } from 'express';
import { GetAllUsersUseCase } from "../../application/use-cases/GetAllUsersUseCase";
import { UserRepositoryInMemory } from "../repository/UserRepositoryInMemory";
import { CreateUserUseCase } from '../../application/use-cases/CreateUserUseCase';
import { FindUserByIdUseCase } from '../../application/use-cases/FindUserByIdUseCase';
import { UpdateUserUseCase } from '../../application/use-cases/UpdateUserUseCase';
import { CreateUserDTO } from '../../application/dtos/CreateUserDTO';
import { EditUserDTO } from '../../application/dtos/EditUserDTO';
import { DeleteUserUseCase } from '../../application/use-cases/DeleteUserUseCase';

export class UserController {
    private repository: UserRepositoryInMemory;

    constructor() {
        this.repository = new UserRepositoryInMemory();
    }

    async getAllUsers(req: Request, res: Response) {
        const useCase = new GetAllUsersUseCase(this.repository);
        const users = await useCase.execute();
        res.json({ data: users });
    }

    async createUser(req: Request, res: Response) {
        const useCase = new CreateUserUseCase(this.repository);
        const dto = new CreateUserDTO(
            req.body.name,
            req.body.email,
            req.body.password
        );
        const user = await useCase.execute(dto);
        res.status(201).json({ data: user });
    }

    async getUserById(req: Request, res: Response) {
        const { id } = req.params;
        const useCase = new FindUserByIdUseCase(this.repository);
        const user = await useCase.execute(id);
        res.json({ data: user });
    }

    async updateUser(req: Request, res: Response) {
        const { id } = req.params;
        const useCase = new UpdateUserUseCase(this.repository);
        const dto = new EditUserDTO(
            id,
            req.body.name,
            req.body.email
        );
        const user = await useCase.execute(dto);
        res.json({ data: user });
    }

    async deleteUser(req: Request, res: Response) {
        const { id } = req.params;
        const useCase = new DeleteUserUseCase(this.repository);
        await useCase.execute(id);
        res.json({ message: `User ${id} deleted` });
    }
}