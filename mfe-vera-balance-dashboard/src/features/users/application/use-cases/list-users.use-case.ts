import type { ListUsersRepository } from '../../domain/repositories/list-users.repository'
import type { User } from '../../domain/entities/user'

export class ListUsersUseCase {
  constructor(private readonly repository: ListUsersRepository) {}
  execute(): Promise<User[]> { return this.repository.execute() }
}
