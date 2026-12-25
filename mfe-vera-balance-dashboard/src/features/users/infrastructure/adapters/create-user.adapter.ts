import { api } from '../../../../infrastructure/http/api'
import type { CreateUserRepository } from '../../domain/repositories/create-user.repository'
import type { User, CreateUserInput } from '../../domain/entities/user'
import { mapUser } from '../mappers/user.mapper'

export class CreateUserAdapter implements CreateUserRepository {
  async execute(input: CreateUserInput): Promise<User> {
    const { data } = await api.post<unknown>('/users', { name: input.name, email: input.email, password: input.password, professional_license: input.professionalLicense, role: input.role })
    return mapUser(data)
  }
}
