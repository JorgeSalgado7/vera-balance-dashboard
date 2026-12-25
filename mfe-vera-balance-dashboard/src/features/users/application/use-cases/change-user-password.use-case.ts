import type { ChangeUserPasswordRepository } from '../../domain/repositories/change-user-password.repository'
import type { ChangePasswordInput } from '../../domain/entities/user'

export class ChangeUserPasswordUseCase {
  constructor(private readonly repository: ChangeUserPasswordRepository) {}
  execute(id: string, input: ChangePasswordInput): Promise<string> { return this.repository.execute(id, input) }
}
