import { CreateRecordController } from '../../../../presentation/http/controllers/create-record.controller'
import type { CreateRecordUseCase } from '../../../../application/use-cases/create-record.use-case'
import { TherapeuticProcessNotFoundError } from '../../../../../therapeutic-processes/domain/errors/therapeutic-process.error'
describe('CreateRecordController', () => {
  it('delegates to its use case', async () => {
    const execute = jest.fn().mockResolvedValue({ id: 'result' })
    await expect(new CreateRecordController({ execute } as unknown as CreateRecordUseCase).execute({ session_date: 'date', attendance: 'attended', therapeutic_process: 'p' })).resolves.toEqual({ id: 'result' })
    expect(execute).toHaveBeenCalled()
  })
  it('translates a missing therapeutic process', async () => {
    const execute = jest.fn().mockRejectedValue(new TherapeuticProcessNotFoundError())
    await expect(new CreateRecordController({ execute } as unknown as CreateRecordUseCase).execute({ session_date: 'date', attendance: 'attended', therapeutic_process: 'p' })).rejects.toMatchObject({ status: 404 })
  })
})
