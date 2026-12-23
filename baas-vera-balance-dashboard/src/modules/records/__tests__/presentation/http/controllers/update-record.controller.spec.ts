import { UpdateRecordController } from '../../../../presentation/http/controllers/update-record.controller'
import type { UpdateRecordUseCase } from '../../../../application/use-cases/update-record.use-case'
import { TherapeuticProcessNotFoundError } from '../../../../../therapeutic-processes/domain/errors/therapeutic-process.error'
describe('UpdateRecordController', () => {
  it('delegates to its use case', async () => {
    const execute = jest.fn().mockResolvedValue({ id: 'result' })
    await expect(new UpdateRecordController({ execute } as unknown as UpdateRecordUseCase).execute('r', { resume: 'text' })).resolves.toEqual({ id: 'result' })
    expect(execute).toHaveBeenCalled()
  })
  it('translates a missing therapeutic process', async () => {
    const execute = jest.fn().mockRejectedValue(new TherapeuticProcessNotFoundError())
    await expect(new UpdateRecordController({ execute } as unknown as UpdateRecordUseCase).execute('r', { resume: 'text' })).rejects.toMatchObject({ status: 404 })
  })
})
