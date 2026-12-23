import { GetRecordByIdController } from '../../../../presentation/http/controllers/get-record-by-id.controller'
import { RecordNotFoundError } from '../../../../domain/errors/record.error'
import type { GetRecordByIdUseCase } from '../../../../application/use-cases/get-record-by-id.use-case'
describe('GetRecordByIdController', () => {
  it('delegates to the use case', async () => {
    const execute = jest.fn().mockResolvedValue({ id: 'r' })
    await expect(new GetRecordByIdController({ execute } as unknown as GetRecordByIdUseCase).execute('r')).resolves.toEqual({ id: 'r' })
    expect(execute).toHaveBeenCalledWith('r')
  })
  it('translates missing records to 404', async () => {
    const execute = jest.fn().mockRejectedValue(new RecordNotFoundError())
    await expect(new GetRecordByIdController({ execute } as unknown as GetRecordByIdUseCase).execute('r')).rejects.toMatchObject({ status: 404 })
  })
})
