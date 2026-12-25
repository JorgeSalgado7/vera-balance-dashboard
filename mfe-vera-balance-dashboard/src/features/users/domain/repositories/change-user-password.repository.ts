import type { ChangePasswordInput } from '../entities/user'

export interface ChangeUserPasswordRepository {
  execute(id: string, input: ChangePasswordInput): Promise<string>
}
