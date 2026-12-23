import { UpdateHomeworkController } from '../../../../presentation/http/controllers/update-homework.controller'
import type { UpdateHomeworkUseCase } from '../../../../application/use-cases/update-homework.use-case'
import { HomeworkNotFoundError } from '../../../../domain/errors/homework.error'
describe('UpdateHomeworkController', () => {
  it('delegates to the use case', async () => {
    const execute = jest.fn().mockResolvedValue({ id: 'h' })
    await expect(new UpdateHomeworkController({ execute } as unknown as UpdateHomeworkUseCase).execute('h', { description: 'd' })).resolves.toEqual({ id: 'h' })
    expect(execute).toHaveBeenCalled()
  })
  it('translates missing resources', async () => {
    const execute = jest.fn().mockRejectedValue(new HomeworkNotFoundError())
    await expect(new UpdateHomeworkController({ execute } as unknown as UpdateHomeworkUseCase).execute('h', { description: 'd' })).rejects.toMatchObject({ status: 404 })
  })
})
