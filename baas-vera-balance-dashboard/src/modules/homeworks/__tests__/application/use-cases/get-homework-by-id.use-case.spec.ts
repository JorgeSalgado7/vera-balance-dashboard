import type { HomeworkRepository } from '../../../domain/repositories/homework.repository'
import type { GetRecordByIdUseCase } from '../../../../records/application/use-cases/get-record-by-id.use-case'
import { GetHomeworkByIdUseCase } from '../../../application/use-cases/get-homework-by-id.use-case'
import { HomeworkNotFoundError } from '../../../domain/errors/homework.error'
describe('GetHomeworkByIdUseCase', () => {
  it('resolves legacy process ids from the record', async () => {
    const findById = jest.fn().mockResolvedValue({ pk: 'h', record: 'r', description: 'd' }); const execute = jest.fn().mockResolvedValue({ therapeutic_process: 'p' })
    expect(await new GetHomeworkByIdUseCase({ findById } as unknown as HomeworkRepository, { execute } as unknown as GetRecordByIdUseCase).execute('h')).toMatchObject({ id: 'h', therapeutic_process: 'p' })
    expect(execute).toHaveBeenCalledWith('r')
  })
  it('rejects missing tasks', async () => {
    await expect(new GetHomeworkByIdUseCase({ findById: jest.fn().mockResolvedValue(null) } as unknown as HomeworkRepository, { execute: jest.fn() } as unknown as GetRecordByIdUseCase).execute('h')).rejects.toBeInstanceOf(HomeworkNotFoundError)
  })
})
