import { Module } from '@nestjs/common'
import { ScryptPasswordHasher } from './infrastructure/services/scrypt-password-hasher'

@Module({
  providers: [ScryptPasswordHasher, { provide: 'IHashPasswordService', useExisting: ScryptPasswordHasher }],
  exports: ['IHashPasswordService'],
})
export class PasswordModule {}
