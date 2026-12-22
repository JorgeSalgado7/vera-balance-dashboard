import { FindUserByEmailUseCase } from '../../../application/use-cases/find-user-by-email.use-case'
import { UserEntity } from '../../../domain/entities/user.entity'

describe('FindUserByEmailUseCase', () => {
  const findByEmail = jest.fn()
  const useCase = new FindUserByEmailUseCase({ findByEmail })
  beforeEach(() => jest.resetAllMocks())
  it('normalizes the email and maps the internal fields needed for authentication', async () => {
    const user = Object.assign(new UserEntity(), { pk: '1', name: 'Ana', email: 'ana@example.com', password: 'hash', password_recovery_code_hash: 'code-hash', password_recovery_expires_at: 'expires', professional_license: '123', role: 'therapist', status: 'active', clinic: null, created_at: 'created', updated_at: 'updated', gsi1pk: 'USER' })
    findByEmail.mockResolvedValue(user)
    const result = await useCase.execute(' ANA@EXAMPLE.COM ')
    expect(findByEmail).toHaveBeenCalledWith('ana@example.com')
    expect(result).toMatchObject({ id: '1', email: 'ana@example.com', password: 'hash', password_recovery_code_hash: 'code-hash', password_recovery_expires_at: 'expires' })
    expect(result).not.toHaveProperty('pk'); expect(result).not.toHaveProperty('gsi1pk')
  })
  it('returns null if no matching user exists', async () => {
    findByEmail.mockResolvedValue(null); await expect(useCase.execute('none@example.com')).resolves.toBeNull()
  })
  it('propagates storage failures', async () => {
    const error = new Error('storage'); findByEmail.mockRejectedValue(error)
    await expect(useCase.execute('ana@example.com')).rejects.toBe(error)
  })
})
