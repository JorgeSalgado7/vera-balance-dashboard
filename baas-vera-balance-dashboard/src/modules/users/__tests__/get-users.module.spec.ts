import { Test } from '@nestjs/testing'
import { UsersModule } from '../users.module'
import { GetUsersUseCase } from '../application/use-cases/get-users.use-case'
import { GetUserByIdUseCase } from '../application/use-cases/get-user-by-id.use-case'
import { FindAllUsersDynamooseAdapter } from '../infrastructure/persistance/adapters/find-all-users-dynamoose.adapter'
import { FindUserByIdDynamooseAdapter } from '../infrastructure/persistance/adapters/find-user-by-id-dynamoose.adapter'
import { UserNotFoundError } from '../domain/errors/user.error'

jest.mock('../infrastructure/persistance/models/user.model', () => ({ UserModel: {} }))
describe('UsersModule consultas', () => {
  it('conecta ambos casos de uso con sus adaptadores', async () => {
    const user = { pk: '1', name: 'Ana', email: 'ana@example.com', password: 'secret', role: 'therapist' }
    const findAll = jest.fn().mockResolvedValue([user])
    const findById = jest.fn().mockResolvedValue(user)
    const module = await Test.createTestingModule({ imports: [UsersModule] })
      .overrideProvider(FindAllUsersDynamooseAdapter).useValue({ findAll })
      .overrideProvider(FindUserByIdDynamooseAdapter).useValue({ findById })
      .compile()
    expect(await module.get(GetUsersUseCase).execute()).toEqual([expect.objectContaining({ id: '1', name: 'Ana' })])
    expect(await module.get(GetUserByIdUseCase).execute('1')).toEqual(expect.objectContaining({ id: '1', name: 'Ana' }))
    expect(findAll).toHaveBeenCalledTimes(1)
    expect(findById).toHaveBeenCalledWith('1')
    findById.mockResolvedValue(null)
    await expect(module.get(GetUserByIdUseCase).execute('missing')).rejects.toBeInstanceOf(UserNotFoundError)
    await module.close()
  })
})
