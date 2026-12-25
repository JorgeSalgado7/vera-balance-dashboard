import { api } from '../../../../infrastructure/http/api'
import type { ListUsersRepository } from '../../domain/repositories/list-users.repository'
import type { User } from '../../domain/entities/user'
import { mapUser } from '../mappers/user.mapper'
import { locales } from '../../../../locales'

export class ListUsersAdapter implements ListUsersRepository {
  async execute(): Promise<User[]> {
    const { data } = await api.get<unknown>('/users')
    if (!Array.isArray(data)) throw new Error(locales.api.requestError)
    return data.map(mapUser)
  }
}
