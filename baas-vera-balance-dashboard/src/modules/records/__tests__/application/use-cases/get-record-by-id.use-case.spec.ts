import { GetRecordByIdUseCase } from '../../../application/use-cases/get-record-by-id.use-case'
import { RecordNotFoundError } from '../../../domain/errors/record.error'
describe('GetRecordByIdUseCase', () => {
  it('maps an existing record', async () => {
    const findById = jest.fn().mockResolvedValue({ pk: 'r', therapeutic_process: 'p', session_date: 'date', attendance: 'attended', created_at: 'a', updated_at: 'b' })
    expect(await new GetRecordByIdUseCase({ findById }).execute('r')).toMatchObject({ id: 'r', therapeutic_process: 'p', resume: null })
    expect(findById).toHaveBeenCalledWith('r')
  })
  it('returns a domain error for an absent record', async () => {
    await expect(new GetRecordByIdUseCase({ findById: jest.fn().mockResolvedValue(null) }).execute('missing')).rejects.toBeInstanceOf(RecordNotFoundError)
  })
})
