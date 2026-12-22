import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InvalidRefreshTokenError } from '../../domain/errors/auth.error'

@Injectable()
export class TokenService {
  constructor(private readonly jwt: JwtService) {}
  private secret(name: 'JWT_ACCESS_SECRET' | 'JWT_REFRESH_SECRET'): string {
    const value = process.env[name]
    if (!value) throw new Error(`${name} is not configured`)
    return value
  }
  async issue(id: string): Promise<{ access_token: string; refresh_token: string }> {
    const [access_token, refresh_token] = await Promise.all([
      this.jwt.signAsync({ sub: id, token_type: 'access' }, { secret: this.secret('JWT_ACCESS_SECRET'), expiresIn: '15m' }),
      this.jwt.signAsync({ sub: id, token_type: 'refresh' }, { secret: this.secret('JWT_REFRESH_SECRET'), expiresIn: '7d' }),
    ])
    return { access_token, refresh_token }
  }
  async verifyRefresh(token: string): Promise<string> {
    const secret = this.secret('JWT_REFRESH_SECRET')
    try {
      const payload = await this.jwt.verifyAsync<{ sub?: unknown; token_type?: unknown }>(token, { secret, algorithms: ['HS256'] })
      if (payload.token_type !== 'refresh' || typeof payload.sub !== 'string' || !payload.sub) throw new Error('invalid')
      return payload.sub
    } catch { throw new InvalidRefreshTokenError() }
  }
}
