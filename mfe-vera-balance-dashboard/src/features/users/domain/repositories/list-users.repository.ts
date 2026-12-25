import type { User } from '../entities/user'

export interface ListUsersRepository {
  execute(): Promise<User[]>
}
