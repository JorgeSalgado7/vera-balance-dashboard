import { GetTherapeuticProcessesController } from '../../../../presentation/http/controllers/get-therapeutic-processes.controller'
import type { GetTherapeuticProcessesUseCase } from '../../../../application/use-cases/get-therapeutic-processes.use-case'
describe('GetTherapeuticProcessesController', () => {
  it('returns the use case result', async () => {
    const execute = jest.fn().mockResolvedValue([])
    await expect(new GetTherapeuticProcessesController({ execute } as unknown as GetTherapeuticProcessesUseCase).execute()).resolves.toEqual([])
    expect(execute).toHaveBeenCalledWith()
  })
})
