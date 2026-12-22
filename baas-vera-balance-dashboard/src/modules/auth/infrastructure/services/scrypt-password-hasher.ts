import { Injectable } from '@nestjs/common'
import { randomBytes, scrypt } from 'crypto'
import { promisify } from 'util'
import type { IHashPasswordService } from '../../domain/services/hash-password.service'

const derive = promisify(scrypt)
@Injectable()
export class ScryptPasswordHasher implements IHashPasswordService {
  async hash(password: string): Promise<string> {
    const salt = randomBytes(16).toString('hex')
    const hash = await derive(password, salt, 64) as Buffer
    return `scrypt:${salt}:${hash.toString('hex')}`
  }
}
