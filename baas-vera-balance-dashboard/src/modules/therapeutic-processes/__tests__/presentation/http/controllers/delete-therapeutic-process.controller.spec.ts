import { DeleteTherapeuticProcessController } from '../../../../presentation/http/controllers/delete-therapeutic-process.controller'
import type { DeleteTherapeuticProcessUseCase } from '../../../../application/use-cases/delete-therapeutic-process.use-case'
import { TherapeuticProcessNotFoundError } from '../../../../domain/errors/therapeutic-process.error'
describe('DeleteTherapeuticProcessController', () => {
  it('delegates deletion', async () => {
    const execute = jest.fn().mockResolvedValue(undefined); await new DeleteTherapeuticProcessController({ execute } as unknown as DeleteTherapeuticProcessUseCase).execute('p'); expect(execute).toHaveBeenCalledWith('p')
  })
  it('translates a missing process to not found', async () => {
    const execute = jest.fn().mockRejectedValue(new TherapeuticProcessNotFoundError())
    await expect(new DeleteTherapeuticProcessController({ execute } as unknown as DeleteTherapeuticProcessUseCase).execute('p')).rejects.toMatchObject({ status: 404 })
  })
})
