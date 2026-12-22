import { Inject, Injectable } from '@nestjs/common'
import { FindUserByEmailUseCase } from '../../../users/application/use-cases/find-user-by-email.use-case'
import type { IVerifyPasswordService } from '../../domain/services/verify-password.service'
import type { ITokenService } from '../interfaces/token.service'
import { InvalidCredentialsError } from '../../domain/errors/auth.error'
import type { LoginDto } from '../dtos/login.dto'
import type { AuthResponseDto } from '../dtos/auth-response.dto'
@Injectable()
export class LoginUseCase {
  constructor(private readonly find: FindUserByEmailUseCase, @Inject('IVerifyPasswordService') private readonly verifier: IVerifyPasswordService, @Inject('ITokenService') private readonly tokens: ITokenService) {}
  async execute(dto: LoginDto): Promise<AuthResponseDto> {
    const user = await this.find.execute(dto.email)
    if (!user || user.status !== 'active' || !(await this.verifier.verify(dto.password, user.password))) throw new InvalidCredentialsError()
    return { ...await this.tokens.issue(user.id), user: { id: user.id, name: user.name, email: user.email, role: user.role } }
  }
}
