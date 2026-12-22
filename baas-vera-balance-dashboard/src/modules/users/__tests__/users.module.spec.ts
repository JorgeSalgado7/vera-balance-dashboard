import { Test } from '@nestjs/testing'
import { UsersModule } from '../users.module'
import { CreateUserUseCase } from '../application/use-cases/create-user.use-case'
import { CreateUserDynamooseAdapter } from '../infrastructure/persistance/adapters/create-user-dynamoose.adapter'
import { FindUserByEmailDynamooseAdapter } from '../infrastructure/persistance/adapters/find-user-by-email-dynamoose.adapter'
import { SendWelcomeEmailUseCase } from '../../emails/application/use-cases/send-welcome-email.use-case'

jest.mock('../infrastructure/persistance/models/user.model', () => ({ UserModel: {} }))
describe('UsersModule', () => {
  it('conecta el caso de uso con repositorio y hash', async () => {
    const create = jest.fn(async entity => entity)
    const findByEmail = jest.fn().mockResolvedValue(null)
    const execute = jest.fn().mockResolvedValue(undefined)
    const module = await Test.createTestingModule({ imports: [UsersModule] })
      .overrideProvider(CreateUserDynamooseAdapter).useValue({ create })
      .overrideProvider(FindUserByEmailDynamooseAdapter).useValue({ findByEmail })
      .overrideProvider(SendWelcomeEmailUseCase).useValue({ execute })
      .compile()
    const result = await module.get(CreateUserUseCase).execute({ name: 'Ana', email: 'ana@example.com', password: 'secret', professional_license: '123', role: 'therapist' })
    expect(result.email).toBe('ana@example.com')
    expect(create.mock.calls[0][0].password).toMatch(/^scrypt:/)
    expect(execute).not.toHaveBeenCalled()
    await module.close()
  })
})
