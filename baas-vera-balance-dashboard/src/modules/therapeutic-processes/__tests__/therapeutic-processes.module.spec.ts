import { Test } from '@nestjs/testing'
import { TherapeuticProcessesModule } from '../therapeutic-processes.module'
import { GetTherapeuticProcessByIdUseCase } from '../application/use-cases/get-therapeutic-process-by-id.use-case'
import { FindTherapeuticProcessByIdDynamooseAdapter } from '../infrastructure/persistance/adapters/find-therapeutic-process-by-id-dynamoose.adapter'
jest.mock('../../users/infrastructure/persistance/models/user.model', () => ({ UserModel: {} }))
describe('TherapeuticProcessesModule', () => {
  it('wires the process lookup and adapter', async () => {
    const module = await Test.createTestingModule({ imports: [TherapeuticProcessesModule] }).compile()
    expect(module.get(GetTherapeuticProcessByIdUseCase)).toBeDefined()
    expect(module.get('FindTherapeuticProcessByIdRepository')).toBe(module.get(FindTherapeuticProcessByIdDynamooseAdapter))
    await module.close()
  })
})
