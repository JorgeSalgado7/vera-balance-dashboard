import { Injectable } from '@nestjs/common'
import { scrypt, timingSafeEqual } from 'crypto'
import { promisify } from 'util'
const derive = promisify(scrypt)
@Injectable()
export class ScryptPasswordVerifier {
  async verify(value: string, encoded: string): Promise<boolean> {
    const parts = encoded.split(':')
    if (parts.length !== 3 || parts[0] !== 'scrypt' || !/^[0-9a-f]{32}$/i.test(parts[1]) || !/^[0-9a-f]{128}$/i.test(parts[2])) return false
    const expected = Buffer.from(parts[2], 'hex')
    const actual = await derive(value, parts[1], 64) as Buffer
    return timingSafeEqual(expected, actual)
  }
}
