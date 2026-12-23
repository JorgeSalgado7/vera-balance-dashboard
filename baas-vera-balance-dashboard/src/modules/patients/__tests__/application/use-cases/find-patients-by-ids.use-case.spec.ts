import { FindPatientsByIdsUseCase } from '../../../application/use-cases/find-patients-by-ids.use-case'
import type { PatientRepository } from '../../../domain/repositories/patient.repository'
import { patient } from '../../fixtures/patient.fixture'
describe('FindPatientsByIdsUseCase', () => {
  it('deduplicates ids and maps the patients', async () => {
    const findByIds = jest.fn().mockResolvedValue([patient])
    const useCase = new FindPatientsByIdsUseCase({ findByIds } as unknown as PatientRepository)
    expect(await useCase.execute(['patient-1', 'patient-1'])).toEqual([expect.objectContaining({ id: 'patient-1' })])
    expect(findByIds).toHaveBeenCalledWith(['patient-1'])
  })
  it('skips storage for an empty list', async () => {
    const findByIds = jest.fn(); expect(await new FindPatientsByIdsUseCase({ findByIds } as unknown as PatientRepository).execute([])).toEqual([]); expect(findByIds).not.toHaveBeenCalled()
  })
})
