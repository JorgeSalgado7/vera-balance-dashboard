import type { User } from '../entities/user'

export interface GetUserRepository {
  execute(id: string): Promise<User>
}
