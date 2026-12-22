import { Inject, Injectable } from '@nestjs/common'
import { GetUserByIdUseCase } from '../../../users/application/use-cases/get-user-by-id.use-case'
import { UserNotFoundError } from '../../../users/domain/errors/user.error'
import { InvalidRefreshTokenError } from '../../domain/errors/auth.error'
import type { ITokenService } from '../interfaces/token.service'
@Injectable()
export class RefreshUseCase {
  constructor(@Inject('ITokenService') private readonly tokens: ITokenService, private readonly getUser: GetUserByIdUseCase) {}
  async execute(refreshToken: string) {
    const id = await this.tokens.verifyRefresh(refreshToken)
    let user
    try { user = await this.getUser.execute(id) } catch (error) { if (error instanceof UserNotFoundError) throw new InvalidRefreshTokenError(); throw error }
    if (user.status !== 'active') throw new InvalidRefreshTokenError()
    return this.tokens.issue(id)
  }
}
