import { GetHomeworkByIdController } from '../../../../presentation/http/controllers/get-homework-by-id.controller'
import type { GetHomeworkByIdUseCase } from '../../../../application/use-cases/get-homework-by-id.use-case'
import { HomeworkNotFoundError } from '../../../../domain/errors/homework.error'
describe('GetHomeworkByIdController', () => {
  it('delegates to the use case', async () => {
    const execute = jest.fn().mockResolvedValue({ id: 'h' })
    await expect(new GetHomeworkByIdController({ execute } as unknown as GetHomeworkByIdUseCase).execute('h')).resolves.toEqual({ id: 'h' })
    expect(execute).toHaveBeenCalled()
  })
  it('translates missing resources', async () => {
    const execute = jest.fn().mockRejectedValue(new HomeworkNotFoundError())
    await expect(new GetHomeworkByIdController({ execute } as unknown as GetHomeworkByIdUseCase).execute('h')).rejects.toMatchObject({ status: 404 })
  })
})
