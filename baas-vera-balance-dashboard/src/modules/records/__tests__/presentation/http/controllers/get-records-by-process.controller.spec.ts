import { GetRecordsByProcessController } from '../../../../presentation/http/controllers/get-records-by-process.controller'
import type { GetRecordsByProcessUseCase } from '../../../../application/use-cases/get-records-by-process.use-case'
import { TherapeuticProcessNotFoundError } from '../../../../../therapeutic-processes/domain/errors/therapeutic-process.error'
describe('GetRecordsByProcessController', () => {
  it('delegates to its use case', async () => {
    const execute = jest.fn().mockResolvedValue({ id: 'result' })
    await expect(new GetRecordsByProcessController({ execute } as unknown as GetRecordsByProcessUseCase).execute('p')).resolves.toEqual({ id: 'result' })
    expect(execute).toHaveBeenCalled()
  })
  it('translates a missing therapeutic process', async () => {
    const execute = jest.fn().mockRejectedValue(new TherapeuticProcessNotFoundError())
    await expect(new GetRecordsByProcessController({ execute } as unknown as GetRecordsByProcessUseCase).execute('p')).rejects.toMatchObject({ status: 404 })
  })
})
