import { SetUserPasswordRecoveryUseCase } from '../../../application/use-cases/set-user-password-recovery.use-case'
describe('SetUserPasswordRecoveryUseCase', () => {
  afterEach(() => jest.useRealTimers())
  it('passes the recovery data and current timestamp to the repository', async () => {
    jest.useFakeTimers().setSystemTime(new Date('2026-01-01T00:00:00.000Z'))
    const set = jest.fn().mockResolvedValue(true)
    const input = { userId: '1', currentPasswordHash: 'old', codeHash: 'code', expiresAt: 'expires' }
    await expect(new SetUserPasswordRecoveryUseCase({ set }).execute(input)).resolves.toBe(true)
    expect(set).toHaveBeenCalledWith(input, '2026-01-01T00:00:00.000Z')
  })
  it('preserves conditional rejections and storage errors', async () => {
    const set = jest.fn().mockResolvedValueOnce(false).mockRejectedValueOnce(new Error('storage'))
    const input = { userId: '1', currentPasswordHash: 'old', codeHash: 'code', expiresAt: 'expires' }
    const useCase = new SetUserPasswordRecoveryUseCase({ set })
    await expect(useCase.execute(input)).resolves.toBe(false)
    await expect(useCase.execute(input)).rejects.toThrow('storage')
  })
})
