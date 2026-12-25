import type { User, UserStatus } from '../entities/user'

export interface UpdateUserStatusRepository {
  execute(id: string, status: UserStatus): Promise<User>
}
