import { SendRecoveryEmailUseCase } from './application/use-cases/send-recovery-email.use-case'
import { Module } from '@nestjs/common'
import { SendWelcomeEmailUseCase } from './application/use-cases/send-welcome-email.use-case'
import { SendEmailResendService } from './infrastructure/services/send-email-resend.service'

@Module({ providers: [SendEmailResendService, SendWelcomeEmailUseCase, SendRecoveryEmailUseCase], exports: [SendWelcomeEmailUseCase, SendRecoveryEmailUseCase] })
export class EmailsModule {}
