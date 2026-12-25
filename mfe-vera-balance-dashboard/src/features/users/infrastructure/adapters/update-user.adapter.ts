import { api } from '../../../../infrastructure/http/api'
import type { UpdateUserRepository } from '../../domain/repositories/update-user.repository'
import type { User, UpdateUserInput } from '../../domain/entities/user'
import { mapUser } from '../mappers/user.mapper'

export class UpdateUserAdapter implements UpdateUserRepository {
  async execute(id: string, input: UpdateUserInput): Promise<User> {
    const { data } = await api.patch<unknown>(`/users/${encodeURIComponent(id)}`, { name: input.name, email: input.email, professional_license: input.professionalLicense, role: input.role })
    return mapUser(data)
  }
}
