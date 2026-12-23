import { CreateHomeworkController } from '../../../../presentation/http/controllers/create-homework.controller'
import type { CreateHomeworkUseCase } from '../../../../application/use-cases/create-homework.use-case'
import { HomeworkNotFoundError } from '../../../../domain/errors/homework.error'
describe('CreateHomeworkController', () => {
  it('delegates to the use case', async () => {
    const execute = jest.fn().mockResolvedValue({ id: 'h' })
    await expect(new CreateHomeworkController({ execute } as unknown as CreateHomeworkUseCase).execute({ description: 'd', record: 'r' })).resolves.toEqual({ id: 'h' })
    expect(execute).toHaveBeenCalled()
  })
  it('translates missing resources', async () => {
    const execute = jest.fn().mockRejectedValue(new HomeworkNotFoundError())
    await expect(new CreateHomeworkController({ execute } as unknown as CreateHomeworkUseCase).execute({ description: 'd', record: 'r' })).rejects.toMatchObject({ status: 404 })
  })
})
