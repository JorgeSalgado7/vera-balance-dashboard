import { api } from '../../../../infrastructure/http/api'
import type { DeleteUserRepository } from '../../domain/repositories/delete-user.repository'

export class DeleteUserAdapter implements DeleteUserRepository {
  async execute(id: string): Promise<void> {
    await api.delete(`/users/${encodeURIComponent(id)}`)
  }
}
