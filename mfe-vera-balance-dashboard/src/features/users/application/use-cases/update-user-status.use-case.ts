import type { UpdateUserStatusRepository } from '../../domain/repositories/update-user-status.repository'
import type { User, UserStatus } from '../../domain/entities/user'

export class UpdateUserStatusUseCase {
  constructor(private readonly repository: UpdateUserStatusRepository) {}
  execute(id: string, status: UserStatus): Promise<User> { return this.repository.execute(id, status) }
}
