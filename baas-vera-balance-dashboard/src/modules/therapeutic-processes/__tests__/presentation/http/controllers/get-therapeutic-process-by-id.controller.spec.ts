import { GetTherapeuticProcessByIdController } from '../../../../presentation/http/controllers/get-therapeutic-process-by-id.controller'
import type { GetTherapeuticProcessByIdUseCase } from '../../../../application/use-cases/get-therapeutic-process-by-id.use-case'
import { TherapeuticProcessNotFoundError } from '../../../../domain/errors/therapeutic-process.error'
describe('GetTherapeuticProcessByIdController', () => {
  it('delegates the process ID', async () => {
    const execute = jest.fn().mockResolvedValue({ id: 'p' })
    await expect(new GetTherapeuticProcessByIdController({ execute } as unknown as GetTherapeuticProcessByIdUseCase).execute('p')).resolves.toEqual({ id: 'p' })
    expect(execute).toHaveBeenCalledWith('p')
  })
  it('translates a missing process', async () => {
    const execute = jest.fn().mockRejectedValue(new TherapeuticProcessNotFoundError())
    await expect(new GetTherapeuticProcessByIdController({ execute } as unknown as GetTherapeuticProcessByIdUseCase).execute('p')).rejects.toMatchObject({ status: 404 })
  })
})
