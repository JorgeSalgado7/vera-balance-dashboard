import type { DeleteUserRepository } from '../../domain/repositories/delete-user.repository'

export class DeleteUserUseCase {
  constructor(private readonly repository: DeleteUserRepository) {}
  execute(id: string): Promise<void> { return this.repository.execute(id) }
}
