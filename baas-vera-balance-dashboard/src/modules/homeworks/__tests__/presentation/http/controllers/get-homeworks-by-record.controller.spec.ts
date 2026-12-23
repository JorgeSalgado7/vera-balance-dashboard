import { GetHomeworksByRecordController } from '../../../../presentation/http/controllers/get-homeworks-by-record.controller'
import type { GetHomeworksByRecordUseCase } from '../../../../application/use-cases/get-homeworks-by-record.use-case'
import { HomeworkNotFoundError } from '../../../../domain/errors/homework.error'
describe('GetHomeworksByRecordController', () => {
  it('delegates to the use case', async () => {
    const execute = jest.fn().mockResolvedValue({ id: 'h' })
    await expect(new GetHomeworksByRecordController({ execute } as unknown as GetHomeworksByRecordUseCase).execute('r')).resolves.toEqual({ id: 'h' })
    expect(execute).toHaveBeenCalled()
  })
  it('translates missing resources', async () => {
    const execute = jest.fn().mockRejectedValue(new HomeworkNotFoundError())
    await expect(new GetHomeworksByRecordController({ execute } as unknown as GetHomeworksByRecordUseCase).execute('r')).rejects.toMatchObject({ status: 404 })
  })
})
