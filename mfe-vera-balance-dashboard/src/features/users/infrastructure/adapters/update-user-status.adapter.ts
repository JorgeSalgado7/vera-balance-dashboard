import { api } from '../../../../infrastructure/http/api'
import type { UpdateUserStatusRepository } from '../../domain/repositories/update-user-status.repository'
import type { User, UserStatus } from '../../domain/entities/user'
import { mapUser } from '../mappers/user.mapper'

export class UpdateUserStatusAdapter implements UpdateUserStatusRepository {
  async execute(id: string, status: UserStatus): Promise<User> {
    const { data } = await api.patch<unknown>(`/users/${encodeURIComponent(id)}/status`, { status })
    return mapUser(data)
  }
}
