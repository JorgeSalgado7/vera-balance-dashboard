import type { User, CreateUserInput } from '../entities/user'

export interface CreateUserRepository {
  execute(input: CreateUserInput): Promise<User>
}
