import type { GetUserRepository } from '../../domain/repositories/get-user.repository'
import type { User } from '../../domain/entities/user'

export class GetUserUseCase {
  constructor(private readonly repository: GetUserRepository) {}
  execute(id: string): Promise<User> { return this.repository.execute(id) }
}
