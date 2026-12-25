import { api } from '../../../../infrastructure/http/api'
import type { GetUserRepository } from '../../domain/repositories/get-user.repository'
import type { User } from '../../domain/entities/user'
import { mapUser } from '../mappers/user.mapper'

export class GetUserAdapter implements GetUserRepository {
  async execute(id: string): Promise<User> {
    const { data } = await api.get<unknown>(`/users/${encodeURIComponent(id)}`)
    return mapUser(data)
  }
}
