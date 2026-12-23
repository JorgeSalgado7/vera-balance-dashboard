import { GetTherapeuticProcessesByPatientController } from '../../../../presentation/http/controllers/get-therapeutic-processes-by-patient.controller'
import type { GetTherapeuticProcessesByPatientUseCase } from '../../../../application/use-cases/get-therapeutic-processes-by-patient.use-case'
describe('GetTherapeuticProcessesByPatientController', () => {
  it('returns the use case result', async () => {
    const execute = jest.fn().mockResolvedValue([])
    await expect(new GetTherapeuticProcessesByPatientController({ execute } as unknown as GetTherapeuticProcessesByPatientUseCase).execute('a')).resolves.toEqual([])
    expect(execute).toHaveBeenCalledWith('a')
  })
})
