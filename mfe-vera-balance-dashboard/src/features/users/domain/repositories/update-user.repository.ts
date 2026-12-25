import type { User, UpdateUserInput } from '../entities/user'

export interface UpdateUserRepository {
  execute(id: string, input: UpdateUserInput): Promise<User>
}
