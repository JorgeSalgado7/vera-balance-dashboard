import { GetTherapeuticProcessesUseCase } from '../../../application/use-cases/get-therapeutic-processes.use-case'
import type { ResolveTherapeuticProcessService } from '../../../application/services/resolve-therapeutic-process.service'
describe('GetTherapeuticProcessesUseCase', () => {
  it('resolves every process returned by the repository', async () => {
    const findAll = jest.fn().mockResolvedValue([{ pk: 'p' }]); const execute = jest.fn().mockResolvedValue({ id: 'p' })
    await expect(new GetTherapeuticProcessesUseCase({ findAll }, { execute } as unknown as ResolveTherapeuticProcessService).execute()).resolves.toEqual([{ id: 'p' }])
    expect(execute).toHaveBeenCalledWith({ pk: 'p' })
  })
})
