import { Injectable } from '@nestjs/common'
import { SendEmailResendService } from '../../infrastructure/services/send-email-resend.service'
@Injectable()
export class SendRecoveryEmailUseCase {
  constructor(private readonly sender: SendEmailResendService) {}
  async execute(email: string, code: string): Promise<void> {
    await this.sender.send(email, 'Recuperacion de contrasena', `Tu codigo de recuperacion es ${code}. Es valido durante cinco minutos.`)
  }
}
