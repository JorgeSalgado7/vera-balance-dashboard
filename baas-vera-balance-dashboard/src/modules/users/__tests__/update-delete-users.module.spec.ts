import { Test } from '@nestjs/testing'
import { UsersModule } from '../users.module'
import { UpdateUserUseCase } from '../application/use-cases/update-user.use-case'
import { DeleteUserUseCase } from '../application/use-cases/delete-user.use-case'
import { FindUserByIdDynamooseAdapter } from '../infrastructure/persistance/adapters/find-user-by-id-dynamoose.adapter'
import { UpdateUserDynamooseAdapter } from '../infrastructure/persistance/adapters/update-user-dynamoose.adapter'
import { DeleteUserDynamooseAdapter } from '../infrastructure/persistance/adapters/delete-user-dynamoose.adapter'
import { UserTherapeuticProcessesDynamooseAdapter } from '../infrastructure/persistance/adapters/user-therapeutic-processes-dynamoose.adapter'

jest.mock('../infrastructure/persistance/models/user.model', () => ({ UserModel: {} }))
describe('UsersModule update and delete', () => {
  it('connects the use cases to their adapters', async () => {
    const user = { pk: '1', name: 'Ana', email: 'ana@example.com', role: 'therapist', updated_at: 'old' }
    const findById = jest.fn().mockResolvedValue(user)
    const update = jest.fn().mockResolvedValue({ ...user, name: 'Nueva' })
    const remove = jest.fn().mockResolvedValue(undefined)
    const hasTherapeuticProcesses = jest.fn().mockResolvedValue(false)
    const module = await Test.createTestingModule({ imports: [UsersModule] })
      .overrideProvider(FindUserByIdDynamooseAdapter).useValue({ findById })
      .overrideProvider(UpdateUserDynamooseAdapter).useValue({ update })
      .overrideProvider(DeleteUserDynamooseAdapter).useValue({ delete: remove })
      .overrideProvider(UserTherapeuticProcessesDynamooseAdapter).useValue({ hasTherapeuticProcesses })
      .compile()
    expect(await module.get(UpdateUserUseCase).execute('1', { name: ' Nueva ' })).toMatchObject({ id: '1', name: 'Nueva' })
    expect(update).toHaveBeenCalledWith(user, { name: 'Nueva' }, expect.any(String))
    await module.get(DeleteUserUseCase).execute('1')
    expect(hasTherapeuticProcesses).toHaveBeenCalledWith('1')
    expect(remove).toHaveBeenCalledWith(user)
    await module.close()
  })
})
