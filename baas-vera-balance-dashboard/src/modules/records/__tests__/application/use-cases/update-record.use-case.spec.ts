import { UpdateRecordUseCase } from '../../../application/use-cases/update-record.use-case'
import { EmptyRecordUpdateError, RecordNotFoundError } from '../../../domain/errors/record.error'
describe('UpdateRecordUseCase', () => {
  it('updates only defined values', async () => {
    const record = { pk: 'r', updated_at: 'old' }; const findById = jest.fn().mockResolvedValue(record); const update = jest.fn().mockResolvedValue({ ...record, resume: null })
    const result = await new UpdateRecordUseCase({ findById }, { update }).execute('r', { resume: null, tools: undefined })
    expect(result.id).toBe('r'); expect(update).toHaveBeenCalledWith(record, { resume: null }, expect.any(String))
  })
  it('rejects empty updates and missing records', async () => {
    const useCase = new UpdateRecordUseCase({ findById: jest.fn().mockResolvedValue(null) }, { update: jest.fn() })
    await expect(useCase.execute('r', {})).rejects.toBeInstanceOf(EmptyRecordUpdateError)
    await expect(useCase.execute('r', { resume: 'text' })).rejects.toBeInstanceOf(RecordNotFoundError)
  })
})
