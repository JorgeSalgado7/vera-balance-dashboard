import type { CreateUserRepository } from '../../domain/repositories/create-user.repository'
import type { User, CreateUserInput } from '../../domain/entities/user'

export class CreateUserUseCase {
  constructor(private readonly repository: CreateUserRepository) {}
  execute(input: CreateUserInput): Promise<User> { return this.repository.execute(input) }
}
