import { scryptSync } from 'crypto'
import { ScryptPasswordHasher } from '../../infrastructure/services/scrypt-password-hasher'

describe('ScryptPasswordHasher', () => {
  it('utiliza una sal aleatoria y produce un hash verificable', async () => {
    const hasher = new ScryptPasswordHasher()
    const first = await hasher.hash('secret')
    const second = await hasher.hash('secret')
    const [algorithm, salt, hash] = first.split(':')
    expect(algorithm).toBe('scrypt')
    expect(scryptSync('secret', salt, 64).toString('hex')).toBe(hash)
    expect(first).not.toBe(second)
  })
})
