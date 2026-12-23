import type { HomeworkRepository } from '../../../domain/repositories/homework.repository'
import type { GetRecordByIdUseCase } from '../../../../records/application/use-cases/get-record-by-id.use-case'
import { UpdateHomeworkUseCase } from '../../../application/use-cases/update-homework.use-case'
import { EmptyHomeworkUpdateError, HomeworkNotFoundError } from '../../../domain/errors/homework.error'
describe('UpdateHomeworkUseCase', () => {
  it('updates a description and resolves legacy process ids', async () => {
    const homework = { pk: 'h', record: 'r' }; const findById = jest.fn().mockResolvedValue(homework); const update = jest.fn().mockResolvedValue({ ...homework, description: 'new' }); const execute = jest.fn().mockResolvedValue({ therapeutic_process: 'p' })
    expect(await new UpdateHomeworkUseCase({ findById, update } as unknown as HomeworkRepository, { execute } as unknown as GetRecordByIdUseCase).execute('h', { description: 'new' })).toMatchObject({ id: 'h', description: 'new', therapeutic_process: 'p' })
    expect(update).toHaveBeenCalledWith(homework, 'new', expect.any(String))
  })
  it('rejects empty updates and missing tasks', async () => {
    const useCase = new UpdateHomeworkUseCase({ findById: jest.fn().mockResolvedValue(null) } as unknown as HomeworkRepository, { execute: jest.fn() } as unknown as GetRecordByIdUseCase)
    await expect(useCase.execute('h', {})).rejects.toBeInstanceOf(EmptyHomeworkUpdateError)
    await expect(useCase.execute('h', { description: 'new' })).rejects.toBeInstanceOf(HomeworkNotFoundError)
  })
})
