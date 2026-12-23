import type { HomeworkRepository } from '../../../domain/repositories/homework.repository'
import type { GetRecordByIdUseCase } from '../../../../records/application/use-cases/get-record-by-id.use-case'
import { CreateHomeworkUseCase } from '../../../application/use-cases/create-homework.use-case'
describe('CreateHomeworkUseCase', () => {
  it('derives the process from the referenced record', async () => {
    const create = jest.fn().mockImplementation(async value => value); const execute = jest.fn().mockResolvedValue({ therapeutic_process: 'p' })
    const result = await new CreateHomeworkUseCase({ create } as unknown as HomeworkRepository, { execute } as unknown as GetRecordByIdUseCase).execute({ description: 'tarea', record: 'r' })
    expect(execute).toHaveBeenCalledWith('r'); expect(create).toHaveBeenCalledWith(expect.objectContaining({ sk: 'HOME_WORK', gsi2pk: 'RECORD#r', therapeutic_process: 'p' })); expect(result.therapeutic_process).toBe('p')
  })
})
