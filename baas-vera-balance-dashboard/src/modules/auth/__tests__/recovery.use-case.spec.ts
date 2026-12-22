import { ForgotPasswordUseCase } from '../application/use-cases/forgot-password.use-case'
import { ResetPasswordUseCase } from '../application/use-cases/reset-password.use-case'
import { ScryptPasswordHasher } from '../infrastructure/services/scrypt-password-hasher'
import { ScryptPasswordVerifier } from '../infrastructure/services/scrypt-password-verifier'
import { ValidateChangeUserPasswordDomainService } from '../../users/domain/services/validate-change-user-password.domain-service'
import { InvalidRecoveryError } from '../domain/errors/auth.error'
import type { FindUserByEmailUseCase } from '../../users/application/use-cases/find-user-by-email.use-case'
import type { SetUserPasswordRecoveryUseCase } from '../../users/application/use-cases/set-user-password-recovery.use-case'
import type { ResetUserPasswordUseCase } from '../../users/application/use-cases/reset-user-password.use-case'
import type { SendRecoveryEmailUseCase } from '../../emails/application/use-cases/send-recovery-email.use-case'

describe('password recovery', () => {
  const hasher = new ScryptPasswordHasher()
  const verifier = new ScryptPasswordVerifier()
  it('stores a hashed six digit code before delivering it', async () => {
    const user = { id: '1', email: 'ana@example.com', password: 'current-hash' }
    let complete!: () => void
    const sent = new Promise<void>(resolve => { complete = resolve })
    const find = { execute: jest.fn().mockResolvedValue(user) }
    const set = { execute: jest.fn().mockResolvedValue(true) }
    const email = { execute: jest.fn().mockImplementation(async () => complete()) }
    const useCase = new ForgotPasswordUseCase(find as unknown as FindUserByEmailUseCase, set as unknown as SetUserPasswordRecoveryUseCase, hasher, email as unknown as SendRecoveryEmailUseCase)
    expect(useCase.execute(user.email)).toHaveProperty('message')
    await sent
    const [recipient, code] = email.execute.mock.calls[0]
    const stored = set.execute.mock.calls[0][0]
    expect(recipient).toBe(user.email)
    expect(code).toMatch(/^\d{6}$/)
    expect(stored).toMatchObject({ userId: '1', currentPasswordHash: 'current-hash' })
    expect(stored.codeHash).not.toBe(code)
    expect(await verifier.verify(code, stored.codeHash)).toBe(true)
    expect(Date.parse(stored.expiresAt) - Date.now()).toBeGreaterThan(290000)
  })
  it('rejects expired or incorrect codes without writing a password', async () => {
    const hash = await hasher.hash('012345')
    const find = { execute: jest.fn().mockResolvedValue({ id: '1', password: 'old', password_recovery_code_hash: hash, password_recovery_expires_at: new Date(Date.now() - 1000).toISOString() }) }
    const reset = { execute: jest.fn() }
    const useCase = new ResetPasswordUseCase(find as unknown as FindUserByEmailUseCase, reset as unknown as ResetUserPasswordUseCase, verifier, new ValidateChangeUserPasswordDomainService())
    const dto = { email: 'ana@example.com', code: '012345', password: 'new', password_confirmation: 'new' }
    await expect(useCase.execute(dto)).rejects.toBeInstanceOf(InvalidRecoveryError)
    find.execute.mockResolvedValue({ id: '1', password: 'old', password_recovery_code_hash: hash, password_recovery_expires_at: new Date(Date.now() + 60000).toISOString() })
    await expect(useCase.execute({ ...dto, code: '999999' })).rejects.toBeInstanceOf(InvalidRecoveryError)
    expect(reset.execute).not.toHaveBeenCalled()
  })
})
