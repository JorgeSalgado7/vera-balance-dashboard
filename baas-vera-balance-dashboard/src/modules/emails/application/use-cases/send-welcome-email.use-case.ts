import { Injectable } from '@nestjs/common'
import { SendEmailResendService } from '../../infrastructure/services/send-email-resend.service'

@Injectable()
export class SendWelcomeEmailUseCase {
  constructor(private readonly sender: SendEmailResendService) {}
  async execute(email: string, name: string): Promise<void> {
    await this.sender.send(email, 'Bienvenido a Vera Balance', `Hola ${name}, bienvenido a Vera Balance.`)
  }
}
