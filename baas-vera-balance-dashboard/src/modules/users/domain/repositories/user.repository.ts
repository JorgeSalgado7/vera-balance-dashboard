import type { UpdateUserChanges } from '../interfaces/update-user-changes'
import type { SetUserPasswordRecoveryDto } from '../../application/dtos/set-user-password-recovery.dto'
import type { ResetUserPasswordDto } from '../../application/dtos/reset-user-password.dto'
import type { UserEntity } from '../entities/user.entity'

export interface IUserRepository {
  create(entity: UserEntity): Promise<UserEntity>
  findByEmail(email: string): Promise<UserEntity | null>
  findAll(): Promise<UserEntity[]>
  findById(id: string): Promise<UserEntity | null>
  update(user: UserEntity, changes: UpdateUserChanges, updatedAt: string): Promise<UserEntity>
  delete(user: UserEntity): Promise<void>
  hasTherapeuticProcesses(userId: string): Promise<boolean>
  set(input: SetUserPasswordRecoveryDto, updatedAt: string): Promise<boolean>
  reset(input: ResetUserPasswordDto, updatedAt: string): Promise<boolean>
}
