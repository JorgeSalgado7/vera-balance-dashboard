import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { UsersModule } from '../users/users.module'
import { EmailsModule } from '../emails/emails.module'
import { PasswordModule } from './password.module'
import { ScryptPasswordVerifier } from './infrastructure/services/scrypt-password-verifier'
import { TokenService } from './infrastructure/services/token.service'
import { ValidateChangeUserPasswordDomainService } from '../users/domain/services/validate-change-user-password.domain-service'
import { LoginUseCase } from './application/use-cases/login.use-case'
import { LogoutUseCase } from './application/use-cases/logout.use-case'
import { RefreshUseCase } from './application/use-cases/refresh.use-case'
import { ForgotPasswordUseCase } from './application/use-cases/forgot-password.use-case'
import { ResetPasswordUseCase } from './application/use-cases/reset-password.use-case'
import { LoginController } from './presentation/http/controllers/login.controller'
import { LogoutController } from './presentation/http/controllers/logout.controller'
import { RefreshController } from './presentation/http/controllers/refresh.controller'
import { ForgotPasswordController } from './presentation/http/controllers/forgot-password.controller'
import { ResetPasswordController } from './presentation/http/controllers/reset-password.controller'
@Module({
  imports: [JwtModule.register({}), UsersModule, EmailsModule, PasswordModule],
  controllers: [LoginController, LogoutController, RefreshController, ForgotPasswordController, ResetPasswordController],
  providers: [ScryptPasswordVerifier, TokenService, { provide: 'IVerifyPasswordService', useExisting: ScryptPasswordVerifier }, { provide: 'ITokenService', useExisting: TokenService }, ValidateChangeUserPasswordDomainService, LoginUseCase, LogoutUseCase, RefreshUseCase, ForgotPasswordUseCase, ResetPasswordUseCase],
})
export class AuthModule {}
