import { GetPatientsUseCase } from '../../../application/use-cases/get-patients.use-case'
import type { PatientRepository } from '../../../domain/repositories/patient.repository'
import { patient } from '../../fixtures/patient.fixture'
describe('GetPatientsUseCase', () => {
  it('maps results and handles empty lists', async () => {
    const findAll = jest.fn().mockResolvedValueOnce([patient]).mockResolvedValueOnce([])
    const useCase = new GetPatientsUseCase({ findAll } as unknown as PatientRepository)
    expect(await useCase.execute()).toEqual([expect.objectContaining({ id: patient.pk, name: patient.name })])
    expect(await useCase.execute()).toEqual([])
  })
  it('propagates query failures', async () => {
    const error = new Error('storage')
    await expect(new GetPatientsUseCase({ findAll: jest.fn().mockRejectedValue(error) } as unknown as PatientRepository).execute()).rejects.toBe(error)
  })
})
