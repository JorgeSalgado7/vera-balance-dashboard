import { Test } from '@nestjs/testing'
import { HomeworksModule } from '../homeworks.module'
import { CreateHomeworkUseCase } from '../application/use-cases/create-homework.use-case'
import { GetHomeworkByIdUseCase } from '../application/use-cases/get-homework-by-id.use-case'
jest.mock('../../users/infrastructure/persistance/models/user.model', () => ({ UserModel: {} }))
describe('HomeworksModule', () => {
  it('wires the task operations', async () => {
    const module = await Test.createTestingModule({ imports: [HomeworksModule] }).compile()
    expect(module.get(CreateHomeworkUseCase)).toBeDefined(); expect(module.get(GetHomeworkByIdUseCase)).toBeDefined(); expect(module.get('HomeworkRepository')).toBeDefined()
    await module.close()
  })
})
