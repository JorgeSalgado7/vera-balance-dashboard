jest.mock('../modules/users/infrastructure/persistance/models/user.model', () => ({ UserModel: {} }))
import { Test } from '@nestjs/testing'
import { CreateUserUseCase } from '../modules/users/application/use-cases/create-user.use-case'
import { LoginUseCase } from '../modules/auth/application/use-cases/login.use-case'
import { ScryptPasswordHasher } from '../modules/auth/infrastructure/services/scrypt-password-hasher'
import { AppModule } from '../app.module'

describe('AppModule composition', () => {
  it('composes users, auth and the shared password hasher', async () => {
    const module = await Test.createTestingModule({ imports: [AppModule] }).compile()
    expect(module.get(CreateUserUseCase)).toBeInstanceOf(CreateUserUseCase)
    expect(module.get(LoginUseCase)).toBeInstanceOf(LoginUseCase)
    expect(module.get('IHashPasswordService')).toBeInstanceOf(ScryptPasswordHasher)
    await module.close()
  })
})
