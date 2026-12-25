import type { UpdateUserRepository } from '../../domain/repositories/update-user.repository'
import type { User, UpdateUserInput } from '../../domain/entities/user'

export class UpdateUserUseCase {
  constructor(private readonly repository: UpdateUserRepository) {}
  execute(id: string, input: UpdateUserInput): Promise<User> { return this.repository.execute(id, input) }
}
