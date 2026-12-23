import type { HomeworkRepository } from '../../../domain/repositories/homework.repository'
import type { GetRecordByIdUseCase } from '../../../../records/application/use-cases/get-record-by-id.use-case'
import { GetHomeworksByRecordUseCase } from '../../../application/use-cases/get-homeworks-by-record.use-case'
describe('GetHomeworksByRecordUseCase', () => {
  it('checks the record and resolves legacy process ids', async () => {
    const findByRecord = jest.fn().mockResolvedValue([{ pk: 'h', record: 'r' }]); const execute = jest.fn().mockResolvedValue({ therapeutic_process: 'p' })
    expect(await new GetHomeworksByRecordUseCase({ findByRecord } as unknown as HomeworkRepository, { execute } as unknown as GetRecordByIdUseCase).execute('r')).toEqual([expect.objectContaining({ id: 'h', therapeutic_process: 'p' })])
    expect(findByRecord).toHaveBeenCalledWith('r')
  })
})
