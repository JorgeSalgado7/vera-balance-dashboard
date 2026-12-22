import { Inject, Injectable } from '@nestjs/common'
import { FindUserByEmailUseCase } from '../../../users/application/use-cases/find-user-by-email.use-case'
import { ResetUserPasswordUseCase } from '../../../users/application/use-cases/reset-user-password.use-case'
import { ValidateChangeUserPasswordDomainService } from '../../../users/domain/services/validate-change-user-password.domain-service'
import type { IVerifyPasswordService } from '../../domain/services/verify-password.service'
import { InvalidRecoveryError } from '../../domain/errors/auth.error'
import type { ResetPasswordDto } from '../dtos/reset-password.dto'
@Injectable()
export class ResetPasswordUseCase {
  constructor(private readonly find: FindUserByEmailUseCase, private readonly reset: ResetUserPasswordUseCase, @Inject('IVerifyPasswordService') private readonly verifier: IVerifyPasswordService, private readonly validate: ValidateChangeUserPasswordDomainService) {}
  async execute(dto: ResetPasswordDto): Promise<{ message: string }> {
    this.validate.execute(dto.password, dto.password_confirmation)
    const user = await this.find.execute(dto.email)
    const hash = user?.password_recovery_code_hash
    const expiresAt = user?.password_recovery_expires_at
    if (!user || !hash || !expiresAt || !Number.isFinite(Date.parse(expiresAt)) || Date.parse(expiresAt) <= Date.now() || !(await this.verifier.verify(dto.code, hash))) throw new InvalidRecoveryError()
    const saved = await this.reset.execute({ userId: user.id, currentPasswordHash: user.password, codeHash: hash, expiresAt, password: dto.password, password_confirmation: dto.password_confirmation })
    if (!saved) throw new InvalidRecoveryError()
    return { message: 'Contrasena restablecida correctamente.' }
  }
}
