import { ResetUserPasswordUseCase } from '../../../application/use-cases/reset-user-password.use-case'
import { ValidateChangeUserPasswordDomainService } from '../../../domain/services/validate-change-user-password.domain-service'
import { InvalidNewUserPasswordError, UserPasswordConfirmationMismatchError } from '../../../domain/errors/user.error'
describe('ResetUserPasswordUseCase', () => {
  const hash = jest.fn(); const reset = jest.fn()
  const input = { userId: '1', currentPasswordHash: 'old', codeHash: 'code', expiresAt: 'expires', password: 'new', password_confirmation: 'new' }
  const useCase = new ResetUserPasswordUseCase(new ValidateChangeUserPasswordDomainService(), { hash }, { reset })
  beforeEach(() => { jest.resetAllMocks(); jest.useFakeTimers().setSystemTime(new Date('2026-01-01T00:00:00.000Z')); hash.mockResolvedValue('new-hash'); reset.mockResolvedValue(true) })
  afterEach(() => jest.useRealTimers())
  it('validates and hashes before attempting conditional reset', async () => {
    await expect(useCase.execute(input)).resolves.toBe(true)
    expect(hash).toHaveBeenCalledWith('new')
    expect(reset).toHaveBeenCalledWith({ userId: '1', currentPasswordHash: 'old', codeHash: 'code', expiresAt: 'expires', passwordHash: 'new-hash' }, '2026-01-01T00:00:00.000Z')
  })
  it('rejects mismatched confirmation before hashing', async () => {
    await expect(useCase.execute({ ...input, password_confirmation: 'other' })).rejects.toBeInstanceOf(UserPasswordConfirmationMismatchError)
    expect(hash).not.toHaveBeenCalled(); expect(reset).not.toHaveBeenCalled()
  })
  it('translates hash range errors and propagates other failures', async () => {
    hash.mockRejectedValueOnce(new RangeError()).mockRejectedValueOnce(new Error('hash unavailable'))
    await expect(useCase.execute(input)).rejects.toBeInstanceOf(InvalidNewUserPasswordError)
    await expect(useCase.execute(input)).rejects.toThrow('hash unavailable')
    expect(reset).not.toHaveBeenCalled()
  })
  it('returns the repository conditional result', async () => {
    reset.mockResolvedValue(false); await expect(useCase.execute(input)).resolves.toBe(false)
  })
})
