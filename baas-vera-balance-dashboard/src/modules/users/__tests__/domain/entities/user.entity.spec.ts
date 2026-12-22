import { UserEntity } from '../../../domain/entities/user.entity'
describe('UserEntity', () => {
  it('initializes the USER sort key without adding recovery credentials', () => {
    const user = new UserEntity()
    expect(user.sk).toBe('USER')
    expect(user).not.toHaveProperty('password_recovery_code_hash')
    expect(user).not.toHaveProperty('password_recovery_expires_at')
  })
})
