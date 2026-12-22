import { Inject, Injectable } from '@nestjs/common'
import { randomInt } from 'crypto'
import { FindUserByEmailUseCase } from '../../../users/application/use-cases/find-user-by-email.use-case'
import { SetUserPasswordRecoveryUseCase } from '../../../users/application/use-cases/set-user-password-recovery.use-case'
import type { IHashPasswordService } from '../../domain/services/hash-password.service'
import { SendRecoveryEmailUseCase } from '../../../emails/application/use-cases/send-recovery-email.use-case'

@Injectable()
export class ForgotPasswordUseCase {
  constructor(private readonly find: FindUserByEmailUseCase, private readonly set: SetUserPasswordRecoveryUseCase, @Inject('IHashPasswordService') private readonly hasher: IHashPasswordService, private readonly email: SendRecoveryEmailUseCase) {}
  execute(email: string): { message: string } {
    void this.process(email).catch(() => { console.error('Password recovery processing failed') })
    return { message: 'Si el correo esta registrado, recibiras un codigo de recuperacion.' }
  }
  private async process(email: string): Promise<void> {
    const user = await this.find.execute(email)
    if (!user) return
    const code = randomInt(0, 1000000).toString().padStart(6, '0')
    const codeHash = await this.hasher.hash(code)
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString()
    const saved = await this.set.execute({ userId: user.id, currentPasswordHash: user.password, codeHash, expiresAt })
    if (saved) await this.email.execute(user.email, code)
  }
}
